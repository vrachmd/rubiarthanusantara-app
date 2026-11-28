type Service = {
  title: string;
  desc: string;
  icon: string;
  theme: string;
};

const SERVICES: Service[] = [
  {
    title: "Perdagangan Perangkat Lunak",
    desc: "Penyediaan software dan lisensi resmi untuk kebutuhan bisnis Anda, dari office suite hingga enterprise solution.",
    icon: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
    theme: "bg-blue-100 text-blue-600",
  },
  {
    title: "Peralatan Telekomunikasi",
    desc: "Perangkat telekomunikasi berkualitas untuk memastikan konektivitas bisnis Anda selalu optimal dan stabil.",
    icon: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z",
    theme: "bg-violet-100 text-violet-600",
  },
  {
    title: "Komputer & Perlengkapan",
    desc: "Hardware komputer, laptop, dan perlengkapan pendukung untuk infrastruktur IT yang andal.",
    icon: "M2 3h20a2 2 0 012 2v14a2 2 0 01-2 2H2a2 2 0 01-2-2V5a2 2 0 012-2zM8 21h8M12 17v4",
    theme: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Pemasangan Jaringan",
    desc: "Instalasi dan konfigurasi jaringan telekomunikasi untuk konektivitas yang cepat dan stabil.",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    theme: "bg-orange-100 text-orange-600",
  },
  {
    title: "Konsultansi IoT",
    desc: "Perancangan dan konsultansi solusi Internet of Things untuk otomasi dan efisiensi operasional bisnis.",
    icon: "M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
    theme: "bg-pink-100 text-pink-600",
  },
  {
    title: "Hosting & Cloud",
    desc: "Infrastruktur komputasi, hosting, dan layanan cloud untuk menjalankan aplikasi bisnis Anda.",
    icon: "M2 2h20a2 2 0 012 2v8a2 2 0 01-2 2H2a2 2 0 01-2-2V4a2 2 0 012-2zM2 14h20a2 2 0 012 2v4a2 2 0 01-2 2H2a2 2 0 01-2-2v-4a2 2 0 012-2zM6 6h.01M6 18h.01",
    theme: "bg-teal-100 text-teal-600",
  },
];

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Layanan Kami
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
            Solusi Lengkap untuk Kebutuhan Teknologi Anda
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Kami menyediakan berbagai layanan teknologi untuk mendukung
            transformasi digital bisnis Anda
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-slate-200 bg-white p-9 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${s.theme}`}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={s.icon} />
                </svg>
              </div>
              <h3 className="font-display mb-3 text-xl font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="text-[0.95rem] text-slate-500">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
