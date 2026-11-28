import Link from "next/link";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#layanan", label: "Layanan" },
  { href: "#tentang", label: "Tentang" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#lokasi", label: "Lokasi" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#" className="flex items-center gap-3">
          <Logo />
          <span className="font-display text-base font-bold tracking-tight text-slate-900">
            RUBI ARTHA NUSANTARA
          </span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="#kontak"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-blue-700"
        >
          Hubungi Kami
        </Link>
      </nav>
    </header>
  );
}
