import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Kontak</h2>
          <h3 className="text-3xl font-bold text-gray-800 mb-3">Hubungi Kami</h3>
          <p className="text-gray-500">Ada pertanyaan? Tim kami siap membantu Anda.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Nama Lengkap" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" />
            </div>
            <input type="text" placeholder="Subjek" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" />
            <textarea rows="5" placeholder="Pesan Anda..." className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none" />
            <button type="submit" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Kirim Pesan
            </button>
          </form>

          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: <FaPhone />, label: 'Telepon', value: '0800-123-SOLUSI' },
              { icon: <FaEnvelope />, label: 'Email', value: 'info@solusitiket.co.id' },
              { icon: <FaMapMarkerAlt />, label: 'Alamat', value: 'Jl. Sudirman No. 123, Jakarta Pusat 10220' },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  {c.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{c.label}</div>
                  <div className="text-gray-500 text-sm">{c.value}</div>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 rounded-xl p-6 mt-4">
              <h4 className="font-bold text-gray-800 mb-2">Jam Operasional</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Senin - Jumat: 08:00 - 21:00</p>
                <p>Sabtu: 09:00 - 18:00</p>
                <p>Minggu: 09:00 - 15:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
