import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Body harus berupa JSON yang valid." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const lead = await db.contactLead.create({
    data: {
      name: parsed.data.name,
      contact: parsed.data.contact,
      service: parsed.data.service ?? "",
      message: parsed.data.message,
    },
    select: { id: true },
  });

  return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
}
