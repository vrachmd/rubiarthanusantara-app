import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-100 to-white pt-40 pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Solusi Teknologi Terpercaya
          </p>
          <h1 className="font-display text-5xl leading-[1.1] font-extrabold tracking-tight text-slate-900">
            Wujudkan{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Transformasi Digital
            </span>{" "}
            Bisnis Anda
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-500">
            RUBI ARTHA NUSANTARA menyediakan layanan teknologi komprehensif —
            dari perdagangan perangkat lunak hingga konsultansi IoT — untuk
            membantu bisnis Anda berkembang di era digital.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5"
            >
              Mulai Konsultasi
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="#layanan"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-3.5 font-semibold text-slate-900 transition-colors hover:border-blue-600 hover:text-blue-600"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/assets/hero-illustration.svg"
            alt="Ilustrasi server dan jaringan digital"
            width={500}
            height={400}
            priority
            className="h-auto w-full max-w-[500px] animate-float drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
