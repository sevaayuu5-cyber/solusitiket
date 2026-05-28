import { useState } from 'react';
import { FaBars, FaTimes, FaTicketAlt } from 'react-icons/fa';

const links = [
  { name: 'Beranda', href: '#hero' },
  { name: 'Tentang', href: '#about' },
  { name: 'Layanan', href: '#services' },
  { name: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#hero" className="flex items-center gap-2">
          <FaTicketAlt className="text-blue-600 text-2xl" />
          <span className="text-xl font-bold text-gray-800">
            Solusi<span className="text-blue-600">Tiket</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors">
              {l.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Hubungi Kami
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-700">
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-gray-600 hover:text-blue-600 font-medium">
              {l.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
