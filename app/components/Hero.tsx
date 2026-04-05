import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, ChevronRight, Star, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import { AIPricingWidget } from './AIPricingWidget';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/store/1920/1080?blur=2" 
          alt="Store Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-blue font-bold tracking-widest text-sm uppercase mb-4 block">İZMİR</span>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Cep Telefonu <br />
              <span className="text-brand-blue">Alım-Satım</span> <br />
              Merkezi
            </h1>
            <p className="text-slate-300 text-lg max-w-lg mb-8 leading-relaxed">
              İzmir genelinde cep telefonu alım-satımı için hızlı teklif, güvenli süreç ve yerinde değerlendirme sunuyoruz. 
              Mobil servis ile değerinde alım, kapıda ödeme ve garantili satış.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button className="bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105">
                <Smartphone size={20} />
                iPhone Alım Satım
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-xl font-bold transition-all">
                Cihazını Değerinde Sat
              </button>
              <button className="text-white/70 hover:text-white flex items-center gap-2 font-medium transition-colors">
                Tüm Cihazları Gör <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-bold text-white">26+</div>
                <div className="text-slate-400 text-sm">Yıllık Tecrübe</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">5000+</div>
                <div className="text-slate-400 text-sm">Mutlu Müşteri</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">12 Ay</div>
                <div className="text-slate-400 text-sm">Garanti</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Trust Score Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold text-lg">Hira İletişim Güven Skoru</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-3xl font-bold text-white">4.6</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs mt-2">161+ değerlendirme, yüksek müşteri memnuniyeti.</p>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Bugün Açık</span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500 uppercase mb-1">Teslimat</div>
                  <div className="text-white text-xs font-bold">Aynı Gün</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-500 uppercase mb-1">Garanti</div>
                  <div className="text-white text-xs font-bold">12 Ay</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-500 uppercase mb-1">Ödeme</div>
                  <div className="text-white text-xs font-bold">Kapıda</div>
                </div>
              </div>
            </div>

            {/* AI Offer Card */}
            <AIPricingWidget variant="hero" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
