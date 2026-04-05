import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { 
  Smartphone, 
  Wrench, 
  Truck, 
  Laptop, 
  Tablet, 
  CheckCircle2, 
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const services = [
  {
    id: 'alim-satim',
    title: 'Alım-Satım Hizmetleri',
    description: 'Telefon, tablet ve bilgisayarlarınızı değerinde alıyor, garantili ikinci el cihaz satışı yapıyoruz.',
    icon: <Smartphone size={32} />,
    features: ['Değerinde Nakit Alım', 'Garantili İkinci El Satış', 'Takas İmkanı', 'Ücretsiz Ekspertiz'],
    color: 'bg-blue-500',
    image: 'https://picsum.photos/seed/buy-sell/800/600'
  },
  {
    id: 'teknik-servis',
    title: 'Teknik Servis & Onarım',
    description: 'Ekran değişimi, batarya değişimi ve anakart onarımı gibi tüm teknik servis işlemlerini garantili yapıyoruz.',
    icon: <Wrench size={32} />,
    features: ['Orijinal Parça Kullanımı', 'Hızlı Onarım', 'Garantili İşlem', 'Sıvı Teması Onarımı'],
    color: 'bg-emerald-500',
    image: 'https://picsum.photos/seed/repair/800/600'
  },
  {
    id: 'mobil-servis',
    title: 'Adrese Gelen Mobil Servis',
    description: 'Vaktiniz yoksa biz size geliyoruz. İzmir içi motorlu kurye ve mobil servis ekibimizle kapınızda hizmet.',
    icon: <Truck size={32} />,
    features: ['Kapıda Nakit Ödeme', 'Yerinde Cihaz Kontrolü', 'Hızlı Teslimat', 'Güvenli Alışveriş'],
    color: 'bg-purple-500',
    image: 'https://picsum.photos/seed/delivery/800/600'
  }
];

const faqs = [
  {
    question: 'WhatsApp üzerinden fiyat bilgisi alabilir miyim?',
    answer: 'Evet, cihazınızın marka, model, hafıza ve kozmetik durumunu (varsa fotoğraflarını) WhatsApp hattımız üzerinden bize ileterek hızlıca ön fiyat teklifi alabilirsiniz.'
  },
  {
    question: 'Cihazımı satmak istiyorum, süreç nasıl işliyor?',
    answer: 'Öncelikle WhatsApp veya sitemiz üzerinden ön teklif alırsınız. Fiyatta anlaştığımızda cihazınızı mağazamıza getirebilir veya İzmir içi mobil servisimizle adresinizden teslim aldırabilirsiniz. Cihaz incelendikten sonra ödemeniz anında nakit veya havale ile yapılır.'
  },
  {
    question: 'Teknik servis işlemleriniz garantili mi?',
    answer: 'Evet, yaptığımız tüm parça değişimleri ve onarım işlemleri Hira İletişim garantisi altındadır. Kullanılan parçanın türüne göre garanti süresi değişiklik gösterebilir.'
  },
  {
    question: 'Hangi bölgelere mobil servis hizmetiniz var?',
    answer: 'İzmir genelinde Buca, Bornova, Karşıyaka, Çiğli, Gaziemir, Karabağlar, Balçova, Narlıdere gibi birçok ilçeye mobil servis ve kurye hizmetimiz bulunmaktadır.'
  }
];

export default function Hizmetler() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/services-hero/1920/1080?blur=4" 
            alt="Hizmetler Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark to-slate-50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-blue font-bold tracking-widest text-sm uppercase mb-4 block">
              PROFESYONEL ÇÖZÜMLER
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
              İzmir Telefon Alım-Satım <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-cyan-400">
                ve Teknik Servis
              </span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Telefon, tablet ve bilgisayar alım-satımından, garantili onarım ve parça değişimine kadar tüm teknolojik ihtiyaçlarınızda yanınızdayız.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-20 -mt-20 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
                    <div className={`absolute inset-0 opacity-20 group-hover:opacity-10 transition-opacity duration-500 ${service.color}`}></div>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg text-slate-800">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-display">
                    {service.title}
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-4 pt-4">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-blue flex-shrink-0" size={20} />
                        <span className="text-slate-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8">
                    <button className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-blue text-white px-8 py-4 rounded-xl font-bold transition-all group">
                      Detaylı Bilgi Al
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-display">
              Net İşlem Akışı
            </h2>
            <p className="text-slate-600 text-lg">
              Sürprizlere yer yok. Hira İletişim'de tüm süreçler şeffaf ve güvenilir bir şekilde ilerler.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: '01', title: 'İletişim', desc: 'WhatsApp veya sitemiz üzerinden bize ulaşın.' },
              { step: '02', title: 'Ön Teklif', desc: 'Cihazınız veya arızanız için hızlıca fiyat alın.' },
              { step: '03', title: 'Kontrol/Onarım', desc: 'Mağazamızda veya adresinizde işlem gerçekleşsin.' },
              { step: '04', title: 'Teslimat & Ödeme', desc: 'Anında nakit ödeme alın veya cihazınızı teslim alın.' }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 shadow-lg shadow-brand-blue/20">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-display">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-slate-600 text-lg">
              Hizmetlerimizle ilgili merak ettiğiniz tüm detaylar.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                >
                  <span className="font-semibold text-slate-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="text-brand-blue flex-shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-slate-400 flex-shrink-0" size={20} />
                  )}
                </button>
                
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            Hemen Fiyat Teklifi Alın
          </h2>
          <p className="text-blue-100 text-lg mb-10">
            Cihazınızı satmak veya tamir ettirmek için WhatsApp üzerinden uzman ekibimizle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-brand-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg">
              WhatsApp'tan Yazın
            </button>
            <button className="bg-brand-dark text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg">
              Bizi Arayın
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
