"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const SERVICE_OPTIONS = [
  "Perdagangan Perangkat Lunak",
  "Peralatan Telekomunikasi",
  "Komputer & Perlengkapan",
  "Pemasangan Jaringan",
  "Konsultansi IoT",
  "Hosting & Cloud",
  "Lainnya",
];

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string };

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export function ContactSection() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: "sending" });
    const form = e.currentTarget;
    const payload = {
      name: new FormData(form).get("name"),
      contact: new FormData(form).get("contact"),
      service: new FormData(form).get("service"),
      message: new FormData(form).get("message"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        errors?: Record<string, string[]>;
      };
      if (!res.ok || !data.ok) {
        const firstFieldError =
          data.errors != null
            ? Object.values(data.errors).flat()[0]
            : undefined;
        throw new Error(
          firstFieldError ?? data.error ?? "Gagal mengirim pesan.",
        );
      }
      form.reset();
      setStatus({ state: "success" });
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Gagal mengirim pesan.",
      });
    }
  }

  return (
    <section id="kontak" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-16 text-center md:px-16 md:py-20">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white">
            Siap Memulai Transformasi Digital?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
            Isi form di bawah — tim kami akan menghubungi Anda kembali.
          </p>

          <form
            onSubmit={onSubmit}
            className="mx-auto mt-10 grid max-w-2xl gap-4 rounded-2xl bg-white p-6 text-left shadow-2xl md:grid-cols-2 md:p-8"
          >
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                Nama
              </span>
              <input
                name="name"
                required
                minLength={3}
                maxLength={100}
                placeholder="Nama lengkap Anda"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                Email / No. HP
              </span>
              <input
                name="contact"
                required
                minLength={5}
                maxLength={100}
                placeholder="email@contoh.id / 08xx"
                className={inputCls}
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                Layanan yang dibutuhkan
              </span>
              <select name="service" className={inputCls} defaultValue="">
                <option value="" disabled>
                  Pilih layanan…
                </option>
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                Kebutuhan Anda
              </span>
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                placeholder="Ceritakan kebutuhan IT bisnis Anda…"
                className={`${inputCls} resize-y`}
              />
            </label>

            {status.state === "success" && (
              <p
                role="status"
                className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 md:col-span-2"
              >
                Pesan terkirim! Terima kasih — tim kami akan segera
                menghubungi Anda.
              </p>
            )}
            {status.state === "error" && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 md:col-span-2"
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={status.state === "sending"}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2"
            >
              {status.state === "sending" ? "Mengirim…" : "Kirim Pesan"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
