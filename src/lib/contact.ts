// Shared validation for the contact-lead form (client + server).
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama minimal 3 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  contact: z
    .string()
    .trim()
    .min(5, "Kontak minimal 5 karakter (email / no. HP)")
    .max(100, "Kontak maksimal 100 karakter"),
  service: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Ceritakan kebutuhan Anda (minimal 10 karakter)")
    .max(2000, "Pesan maksimal 2000 karakter"),
});

export type ContactInput = z.infer<typeof contactSchema>;
