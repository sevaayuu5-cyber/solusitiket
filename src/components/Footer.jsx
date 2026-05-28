import { FaTicketAlt, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <FaTicketAlt className="text-blue-400 text-xl" />
              <span className="text-lg font-bold text-white">
                Solusi<span className="text-blue-400">Tiket</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Platform pemesanan tiket terpercaya di Indonesia. Melayani kebutuhan perjalanan Anda sejak 2011.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">Tiket Pesawat</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Tiket Kereta Api</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Tiket Bus</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Reservasi Hotel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Kontak</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Karir</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Ikuti Kami</h4>
            <div className="flex gap-3">
              {[FaFacebook, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2026 SolusiTiket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
