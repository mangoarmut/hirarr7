import React from 'react';
import { Link } from 'react-router';
import { Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { BusinessHours } from './BusinessHours';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-brand-dark font-bold text-2xl">H</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Hira İletişim</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              1998'den beri İzmir, Karşıyaka'da güvenilir teknoloji çözümleri.
            </p>
            <div className="space-y-4">
              <a href="tel:05424363403" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                <Phone size={18} className="text-brand-blue" />
                <span className="font-bold">0542 436 34 03</span>
              </a>
              <BusinessHours />
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-all"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-8 text-lg">Hızlı Bağlantılar</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Cep Telefonu</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Markalar</Link></li>
              <li><Link to="/cihazini-sat" className="hover:text-white transition-colors">Cihazını Sat</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Cihaz Bul</Link></li>
              <li><Link to="/hizmetler" className="hover:text-white transition-colors">Hizmetler</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Çözüm Merkezi</Link></li>
            </ul>
          </div>

          {/* Corporate */}
          <div>
            <h4 className="font-bold mb-8 text-lg">Kurumsal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Hakkımızda</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">İletişim</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Galeri</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">İade Politikası</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Gizlilik Politikası</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Kullanım Koşulları</Link></li>
            </ul>
          </div>

          {/* Mobile Service */}
          <div>
            <h4 className="font-bold mb-8 text-lg">Mobil Servis</h4>
            <div className="grid grid-cols-2 gap-4 text-slate-400 text-sm">
              <ul className="space-y-4">
                <li><Link to="/" className="hover:text-white transition-colors">Buca</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Bornova</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Menemen</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Narlıdere</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Karabağlar</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Gaziemir</Link></li>
              </ul>
              <ul className="space-y-4">
                <li><Link to="/" className="hover:text-white transition-colors">Aliağa</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Balçova</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Bayraklı</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Karşıyaka</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors">Kemalpaşa</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center text-slate-500 text-xs">
          <p>© 2026 Hira İletişim. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};
