import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Home, ChevronRight, Smartphone, Tag, Search, Filter } from 'lucide-react';
import { db } from '../services/db.server';

export async function loader() {
  // Fetch products from SQLite (Simulating D1)
  const products = db.prepare(`
    SELECT id, title, slug, images, price, currency, condition, brand, availability
    FROM products
    ORDER BY created_at DESC
  `).all() as any[];

  // Parse images JSON
  const parsedProducts = products.map(p => ({
    ...p,
    images: JSON.parse(p.images || '[]')
  }));

  return { products: parsedProducts };
}

export default function ProductsList() {
  const { products } = useLoaderData<typeof loader>();
  const [activeBrand, setActiveBrand] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique brands
  const brands = ['Tümü', ...Array.from(new Set(products.map(p => p.brand)))];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesBrand = activeBrand === 'Tümü' || product.brand === activeBrand;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      {/* Page Header */}
      <div className="bg-brand-dark pt-40 pb-20 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Cihazlarımız
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-lg max-w-2xl mx-auto"
        >
          Sıfır ve garantili ikinci el telefon, tablet ve aksesuarlar.
        </motion.p>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-brand-blue transition-colors flex items-center gap-1">
            <Home size={14} />
          </Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-medium">Ürünler</span>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Brands */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeBrand === brand 
                    ? 'bg-brand-dark text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Cihaz ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-white shadow-sm"
            />
          </div>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <Smartphone size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Ürün Bulunamadı</h3>
            <p className="text-slate-500">Arama kriterlerinize uygun cihaz bulunamadı.</p>
            <button 
              onClick={() => { setActiveBrand('Tümü'); setSearchQuery(''); }}
              className="mt-6 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 group flex flex-col hover:shadow-md transition-shadow"
            >
              <Link to={`/urun/${product.slug}`} className="block relative aspect-square overflow-hidden bg-slate-50 p-6">
                <img 
                  src={product.images[0] || 'https://picsum.photos/seed/placeholder/800/800'} 
                  alt={product.title} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {product.condition === 'used' && (
                  <div className="absolute top-4 left-4 bg-brand-dark text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    İkinci El
                  </div>
                )}
                {product.condition === 'new' && (
                  <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    Sıfır
                  </div>
                )}
              </Link>
              <div className="p-6 flex flex-col flex-grow border-t border-slate-100">
                <div className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2">
                  {product.brand}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2 leading-snug group-hover:text-brand-blue transition-colors">
                  <Link to={`/urun/${product.slug}`}>{product.title}</Link>
                </h3>
                <div className="mt-auto flex items-center justify-between">
                  <div className="text-xl font-black text-slate-900">
                    {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: product.currency || 'TRY', maximumFractionDigits: 0 }).format(product.price)}
                  </div>
                  <Link 
                    to={`/urun/${product.slug}`}
                    className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors"
                  >
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
}
