const DETAILS = [
  {
    title: "Alamat",
    desc: "Dusun 01, RT 004, RW 004, Ciawiasih, Susukan Lebak, Kabupaten Cirebon, Jawa Barat 45185",
    icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 10m-3 0a3 3 0 106 0 3 3 0 10-6 0",
  },
  {
    title: "Email",
    desc: "info@rubiarthanusantara.co.id",
    icon: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM22 6l-10 7L2 6",
  },
  {
    title: "Telepon",
    desc: "Hubungi kami untuk informasi lebih lanjut",
    icon: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z",
  },
];

export function Location() {
  return (
    <section id="lokasi" className="scroll-mt-24 bg-slate-50 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <div>
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Lokasi Kami
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">
            Temukan Kami di Cirebon
          </h2>
          <p className="mt-5 text-slate-500">
            Kantor kami berlokasi strategis di Kabupaten Cirebon, Jawa Barat.
            Siap melayani kebutuhan IT Anda.
          </p>
          <div className="mt-8 flex flex-col gap-5">
            {DETAILS.map((d) => (
              <div key={d.title} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={d.icon} />
                  </svg>
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{d.title}</h3>
                  <p className="text-sm text-slate-500">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-slate-200 bg-slate-200 shadow-xl">
          <div className="p-10 text-center text-slate-500">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-4 opacity-40" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <p className="text-sm">
              Susukan Lebak, Kabupaten Cirebon
              <br />
              Jawa Barat 45185
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
