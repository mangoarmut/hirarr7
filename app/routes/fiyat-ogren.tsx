import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AIPricingWidget } from '../components/AIPricingWidget';
import { motion } from 'motion/react';
import { ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

export default function FiyatOgren() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Cihazının Değerini <span className="text-brand-blue">Yapay Zeka</span> ile Öğren
              </h1>
              <p className="text-lg text-slate-600">
                Satmak istediğiniz cihazın marka, model ve kozmetik durumunu seçin. Gelişmiş yapay zeka asistanımız, güncel piyasa verilerini analiz ederek saniyeler içinde size en adil fiyat aralığını sunsun.
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <AIPricingWidget />
            </motion.div>

            <motion.div 
              className="lg:col-span-5 space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Neden Hira İletişim?</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-brand-blue">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Gerçek Değerinde Alım</h4>
                      <p className="text-sm text-slate-600">Yapay zeka destekli sistemimiz ve 26 yıllık tecrübemizle cihazınıza her zaman en doğru ve adil fiyatı veriyoruz.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-emerald-500">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Anında Nakit Ödeme</h4>
                      <p className="text-sm text-slate-600">Cihazınızı mağazamıza getirdiğinizde veya mobil ekibimiz adresinize geldiğinde ödemenizi anında nakit veya havale ile yapıyoruz.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-purple-500">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Güvenli Veri Silme</h4>
                      <p className="text-sm text-slate-600">Cihazınızı satın almadan önce tüm kişisel verilerinizi gözünüzün önünde kalıcı olarak siliyoruz.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-dark rounded-3xl p-8 text-white text-center">
                <h3 className="text-xl font-bold mb-4">Toplu Cihaz mı Satacaksınız?</h3>
                <p className="text-slate-400 text-sm mb-6">Kurumsal firmalar için toplu cihaz alım hizmetimiz bulunmaktadır. Özel fiyatlandırma için bize ulaşın.</p>
                <button className="bg-white text-brand-dark px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors w-full">
                  Kurumsal İletişim
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
