import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="#" className="flex items-center gap-3">
              <Logo />
              <span className="font-display text-base font-bold tracking-tight">
                RUBI ARTHA NUSANTARA
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              Solusi teknologi terpercaya untuk transformasi digital bisnis
              Anda.
            </p>
          </div>
          <nav aria-label="Layanan">
            <h3 className="mb-5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Layanan
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              {["Perangkat Lunak", "Telekomunikasi", "Komputer", "IoT"].map(
                (l) => (
                  <li key={l}>
                    <Link href="#layanan" className="text-slate-300 hover:text-white">
                      {l}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <nav aria-label="Perusahaan">
            <h3 className="mb-5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Perusahaan
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                ["Tentang Kami", "#tentang"],
                ["Keunggulan", "#keunggulan"],
                ["Lokasi", "#lokasi"],
                ["Kontak", "#kontak"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-slate-300 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Kontak
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-300">
              <li>info@rubiarthanusantara.co.id</li>
              <li>Cirebon, Jawa Barat</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} RUBI ARTHA NUSANTARA. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
