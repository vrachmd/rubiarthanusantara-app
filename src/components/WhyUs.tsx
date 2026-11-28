const ITEMS = [
  {
    title: "Resmi & Terdaftar",
    desc: "Perusahaan resmi terdaftar di Kementerian Hukum RI dengan dokumen valid.",
    icon: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
  },
  {
    title: "Responsif",
    desc: "Tim kami siap merespons kebutuhan IT Anda dengan cepat dan tepat.",
    icon: "M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0M12 6v6l4 2",
  },
  {
    title: "Terpercaya",
    desc: "Transparansi data dan dokumen resmi yang dapat diverifikasi.",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  },
  {
    title: "Layanan Lengkap",
    desc: "Solusi end-to-end dari hardware, software, hingga konsultansi.",
    icon: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
  },
];

export function WhyUs() {
  return (
    <section id="keunggulan" className="scroll-mt-24 bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase">
            Mengapa Kami
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            Keunggulan yang Membedakan
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Kami berkomitmen memberikan layanan terbaik dengan standar profesional
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
              </div>
              <h3 className="font-display mb-3 text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
