import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  "Perdagangan besar perangkat lunak dan hardware resmi",
  "Konsultansi dan perancangan solusi IoT",
  "Pemasangan jaringan telekomunikasi dan sistem elektronika",
  "Hosting, cloud, dan pengolahan data",
];

export function About() {
  return (
    <section id="tentang" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <div className="relative">
          <Image
            src="/assets/about-illustration.svg"
            alt="Ilustrasi workspace modern"
            width={500}
            height={400}
            className="h-auto w-full rounded-3xl"
          />
          <dl className="absolute -right-3 -bottom-7 flex gap-8 rounded-2xl bg-white px-8 py-6 shadow-xl">
            {[
              ["11+", "Layanan IT"],
              ["24/7", "Support"],
              ["100%", "Resmi"],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-extrabold text-blue-600">{num}</dd>
                <dd className="text-xs font-medium text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Tentang Kami
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
            Partner Teknologi Terpercaya untuk Bisnis Anda
          </h2>
          <p className="mt-5 text-slate-500">
            RUBI ARTHA NUSANTARA adalah Perseroan Perorangan yang bergerak di
            bidang teknologi informasi. Berlokasi di Cirebon, Jawa Barat, kami
            melayani kebutuhan IT bisnis dari skala kecil hingga menengah.
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <span className="text-[0.95rem] text-slate-700">{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href="#kontak"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5"
          >
            Pelajari Lebih Lanjut
          </Link>
        </div>
      </div>
    </section>
  );
}
