export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-blue-50 rounded-2xl p-10 text-center">
              <div className="text-7xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-gray-800">SolusiTiket</h3>
              <p className="text-gray-500 text-sm mt-1">Sejak 2011</p>
              <div className="mt-6 flex justify-center gap-3">
                {['✈️', '🚄', '🚌', '🏨'].map((e, i) => (
                  <span key={i} className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Tentang Kami</h2>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Platform Tiket <span className="text-blue-600">Terpercaya</span> di Indonesia
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              SolusiTiket didirikan pada tahun 2011 dengan visi menyederhanakan proses
              pemesanan tiket perjalanan di Indonesia. Kami menghubungkan pelanggan dengan
              ratusan maskapai, operator kereta api, dan penyedia akomodasi terkemuka.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Dengan teknologi terdepan dan komitmen terhadap kepuasan pelanggan, kami telah
              melayani lebih dari 50.000 pelanggan dan memproses jutaan transaksi secara aman.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {['Real-time Booking', 'Harga Transparan', 'Support 24/7', 'Pembayaran Aman'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
