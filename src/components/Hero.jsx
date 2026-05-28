export default function Hero() {
  return (
    <section id="hero" className="bg-blue-600 pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Solusi Tiket Terpercaya untuk Perjalanan Anda
        </h1>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
          Pesan tiket pesawat, kereta api, bus, dan hotel dengan harga terbaik.
          Proses cepat, aman, dan pelayanan 24/7.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#services" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
            Lihat Layanan
          </a>
          <a href="#contact" className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
            Hubungi Kami
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { val: '50K+', label: 'Pelanggan' },
            { val: '100+', label: 'Mitra' },
            { val: '99%', label: 'Kepuasan' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-white">{s.val}</div>
              <div className="text-blue-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
