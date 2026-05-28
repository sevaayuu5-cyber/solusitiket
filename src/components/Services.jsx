import { FaPlane, FaTrain, FaBus, FaHotel, FaHeadset } from 'react-icons/fa';

const services = [
  { icon: <FaPlane />, title: 'Tiket Pesawat', desc: 'Domestik & internasional dari seluruh maskapai ternama dengan harga kompetitif.' },
  { icon: <FaTrain />, title: 'Tiket Kereta Api', desc: 'Booking tiket kereta seluruh Indonesia dengan pemilihan kursi real-time.' },
  { icon: <FaBus />, title: 'Tiket Bus & Travel', desc: 'Tiket bus AKAP dan travel antar kota dengan berbagai pilihan kelas.' },
  { icon: <FaHotel />, title: 'Reservasi Hotel', desc: 'Akomodasi dari budget hingga bintang lima dengan harga spesial.' },
  { icon: <FaHeadset />, title: 'Corporate Travel', desc: 'Solusi perjalanan bisnis dengan dashboard manajemen dan laporan lengkap.' },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Layanan</h2>
          <h3 className="text-3xl font-bold text-gray-800 mb-3">Semua Kebutuhan Perjalanan Anda</h3>
          <p className="text-gray-500 max-w-xl mx-auto">Layanan lengkap untuk perjalanan yang nyaman dan berkesan.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-xl mb-4">
                {s.icon}
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">{s.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
