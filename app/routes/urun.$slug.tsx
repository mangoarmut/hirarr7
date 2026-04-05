import React from 'react';
import type { Route } from "./+types/urun.$slug";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { ShieldCheck, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router';
import { db } from '../services/db.server';

export async function loader({ params, context }: Route.LoaderArgs) {
  // Fetch product from SQLite (Simulating D1)
  const product = db.prepare("SELECT * FROM products WHERE slug = ?").get(params.slug) as any;

  if (!product) {
    throw new Response("Ürün Bulunamadı", { status: 404 });
  }

  const parsedImages = JSON.parse(product.images || '[]');
  const parsedSpecs = JSON.parse(product.specs || '{}');

  // Parse features if they exist (assuming we might add them later, fallback to defaults for now)
  const features = [
    "Hızlı Teslimat",
    "Mağazadan Görerek Alma İmkanı",
    "Hira İletişim Güvencesi",
    product.condition === 'new' ? "Sıfır Kapalı Kutu" : "Kontrol Edilmiş İkinci El",
    "Orijinal Ürün"
  ];

  return { product: { ...product, images: parsedImages, specs: parsedSpecs, features } };
}

// SEO ve Schema.org Entegrasyonu
export function meta({ data }: Route.MetaArgs) {
  if (!data?.product) return [{ title: "Ürün Bulunamadı | Hira İletişim" }];
  
  const { product } = data;
  
  return [
    { title: `${product.title} | Hira İletişim` },
    { name: "description", content: product.description },
    { property: "og:title", content: product.title },
    { property: "og:description", content: product.description },
    { property: "og:image", content: product.images[0] || '' },
    { property: "og:type", content: "product" },
    { property: "product:price:amount", content: product.price.toString() },
    { property: "product:price:currency", content: product.currency || 'TRY' },
  ];
}

export default function ProductDetail({ data }: Route.ComponentProps) {
  if (!data) return null;
  const { product } = data;

  // Schema.org JSON-LD (Google Merchant Center & SEO için kritik)
  const schemaOrg = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
    "image": product.images,
    "description": product.description,
    "sku": product.id,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "offers": {
      "@type": "Offer",
      "url": `https://hirailetisim.com/urun/${product.slug}`, // Gerçek URL olacak
      "priceCurrency": product.currency || 'TRY',
      "price": product.price,
      "itemCondition": product.condition === 'used' ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition",
      "availability": product.availability === 'in_stock' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "Hira İletişim"
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      
      {/* Schema.org Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }} />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-brand-blue transition-colors">Ana Sayfa</Link>
          <ChevronRight size={16} />
          <Link to="/urunler" className="hover:text-brand-blue transition-colors">Ürünler</Link>
          <ChevronRight size={16} />
          <span className="text-slate-900 font-medium truncate">{product.title}</span>
        </nav>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            
            {/* Product Image */}
            <div className="p-8 lg:p-12 bg-slate-50/50 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-100">
                <img 
                  src={product.images[0] || 'https://picsum.photos/seed/placeholder/800/800'} 
                  alt={product.title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                {product.condition === 'used' && (
                  <div className="absolute top-4 left-4 bg-brand-dark text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    İkinci El
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12 flex flex-col">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-brand-blue font-bold text-sm tracking-wider uppercase">{product.brand}</span>
                <span className="text-slate-300">•</span>
                <div className="flex items-center text-amber-400 text-sm">
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <span className="text-slate-500 ml-1">(GMB Puanı)</span>
                </div>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 font-display leading-tight">
                {product.title}
              </h1>
              
              <div className="text-4xl font-bold text-brand-blue mb-6">
                {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: product.currency || 'TRY' }).format(product.price)}
              </div>

              <p className="text-slate-600 text-lg leading-relaxed mb-8 whitespace-pre-line">
                {product.description}
              </p>

              {/* Specs Table */}
              {Object.keys(product.specs).length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Özellikler</h3>
                  <div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden">
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <div key={key} className={`flex items-center p-3 text-sm ${idx !== 0 ? 'border-t border-slate-100' : ''}`}>
                        <span className="font-medium text-slate-500 w-1/3">{key}</span>
                        <span className="text-slate-900 w-2/3">{value as React.ReactNode}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-10">
                {product.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto space-y-4">
                {/* No-Cart Policy: Sadece WhatsApp Butonu */}
                <WhatsAppButton productName={product.title} />
                
                <div className="flex items-center justify-center gap-2 text-sm text-slate-500 bg-slate-50 py-3 rounded-xl border border-slate-100">
                  <ShieldCheck size={18} className="text-brand-blue" />
                  <span>Hira İletişim güvencesiyle mağazadan teslim.</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
