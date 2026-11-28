import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RUBI ARTHA NUSANTARA — Solusi Teknologi Terpercaya",
  description:
    "RUBI ARTHA NUSANTARA: perdagangan perangkat lunak, telekomunikasi, komputer, pemasangan jaringan, konsultansi IoT, hosting & cloud di Cirebon, Jawa Barat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-700">
        {children}
      </body>
    </html>
  );
}
