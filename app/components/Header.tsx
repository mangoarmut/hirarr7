import React from 'react';
import { Link } from 'react-router';
import { Search, User, Heart, ShoppingBag, Phone } from 'lucide-react';
import { cn } from '@/app/lib/utils';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-brand-dark font-bold text-2xl">H</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Hira İletişim</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/urunler" className="hover:text-brand-blue transition-colors">Ürünler</Link>
            <Link to="/hizmetler" className="hover:text-brand-blue transition-colors">Hizmetler</Link>
            <Link to="/cihazini-sat" className="hover:text-brand-blue transition-colors">Cihazını Sat</Link>
            <Link to="/fiyat-ogren" className="hover:text-brand-blue transition-colors">Fiyat Öğren</Link>
            <Link to="/" className="hover:text-brand-blue transition-colors">Cihaz Bul</Link>
            <Link to="/blog" className="hover:text-brand-blue transition-colors">Blog</Link>
            <Link to="/" className="hover:text-brand-blue transition-colors">Çözüm Merkezi</Link>
            <Link to="/" className="hover:text-brand-blue transition-colors">Galeri</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-5">
            <button className="hidden lg:flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/20 text-sm font-medium hover:bg-emerald-500/20 transition-all">
              <Phone size={16} />
              <span>Hemen Ara</span>
            </button>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Search size={20} /></button>
              <Link to="/admin" className="p-2 hover:bg-white/10 rounded-full transition-colors"><User size={20} /></Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
