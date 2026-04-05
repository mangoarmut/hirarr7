import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { 
  Smartphone, 
  Tablet, 
  Laptop, 
  Search, 
  MapPin, 
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const faqs = [
  {
    question: 'Cihazımı satmak için ne yapmalıyım?',
    answer: 'Yukarıdaki formu eksiksiz doldurarak bize iletin. Ekibimiz cihazınızın durumuna göre en iyi fiyat teklifini WhatsApp üzerinden size sunacaktır.'
  },
  {
    question: 'Fiyat neye göre belirleniyor?',
    answer: 'Cihazınızın marka, model, hafıza kapasitesi, kozmetik durumu (çizik, vuruk vb.), pil sağlığı ve kutu/fatura durumuna göre güncel piyasa değerleri üzerinden belirlenir.'
  },
  {
    question: 'Fatura gerekli mi?',
    answer: 'Fatura zorunlu değildir ancak faturası olan cihazlar her zaman daha yüksek fiyattan değerlendirilir.'
  },
  {
    question: 'Ödeme ne zaman yapılır?',
    answer: 'Cihazınızı mağazamızda veya adresinizde kontrol ettikten hemen sonra, anlaştığımız tutarı anında nakit veya banka havalesi ile ödüyoruz.'
  }
];

export default function CihaziniSat() {
  const [deviceType, setDeviceType] = useState<'telefon' | 'tablet' | 'bilgisayar'>('telefon');
  const [condition, setCondition] = useState<'ikinci_el' | 'sifir'>('ikinci_el');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form States
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [memory, setMemory] = useState('');
  const [ram, setRam] = useState('');
  const [processor, setProcessor] = useState('');
  const [storage, setStorage] = useState('');
  const [batteryCycle, setBatteryCycle] = useState('');
  const [connectionType, setConnectionType] = useState('');
  const [notes, setNotes] = useState('');
  
  const [accessories, setAccessories] = useState<string[]>([]);
  const [damages, setDamages] = useState<string[]>([]);

  const toggleAccessory = (acc: string) => {
    setAccessories(prev => prev.includes(acc) ? prev.filter(a => a !== acc) : [...prev, acc]);
  };

  const toggleDamage = (dmg: string) => {
    setDamages(prev => prev.includes(dmg) ? prev.filter(d => d !== dmg) : [...prev, dmg]);
  };

  const handleWhatsAppSubmit = () => {
    let message = `Merhaba, cihazımı satmak istiyorum.\n\n`;
    message += `*Tür:* ${deviceType.toUpperCase()}\n`;
    message += `*Durum:* ${condition === 'ikinci_el' ? 'İkinci El' : 'Sıfır (Kapalı Kutu)'}\n`;
    if (brand) message += `*Marka:* ${brand}\n`;
    if (model) message += `*Model:* ${model}\n`;
    
    if (deviceType === 'telefon') {
      if (memory) message += `*Hafıza:* ${memory}\n`;
      if (ram) message += `*RAM:* ${ram}\n`;
    } else if (deviceType === 'tablet') {
      if (memory) message += `*Hafıza:* ${memory}\n`;
      if (connectionType) message += `*Bağlantı:* ${connectionType}\n`;
    } else if (deviceType === 'bilgisayar') {
      if (processor) message += `*İşlemci:* ${processor}\n`;
      if (ram) message += `*RAM:* ${ram}\n`;
      if (storage) message += `*Depolama:* ${storage}\n`;
      if (batteryCycle) message += `*Pil Devri:* ${batteryCycle}\n`;
    }

    if (accessories.length > 0) message += `*Aksesuarlar:* ${accessories.join(', ')}\n`;
    if (damages.length > 0) message += `*Kozmetik/Hatalar:* ${damages.join(', ')}\n`;
    if (notes) message += `*Ek Notlar:* ${notes}\n`;

    const whatsappUrl = `https://wa.me/905424363403?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-48 bg-slate-900 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Cihazını sat</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Telefon, tablet veya bilgisayarınız için hızlı ön teklif alın. Formu doldurun, ekip WhatsApp üzerinden geri dönüş yapsın.
        </p>
      </section>

      {/* Main Form Area (Pulled up over the dark background) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 mb-24">
        
        {/* Device Type Tabs */}
        <div className="flex bg-slate-800/80 backdrop-blur-md p-1.5 rounded-2xl mb-6 shadow-xl border border-white/10">
          <button 
            onClick={() => setDeviceType('telefon')}
            className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${deviceType === 'telefon' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone size={18} /> Telefon
          </button>
          <button 
            onClick={() => setDeviceType('tablet')}
            className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${deviceType === 'tablet' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            <Tablet size={18} /> Tablet
          </button>
          <button 
            onClick={() => setDeviceType('bilgisayar')}
            className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${deviceType === 'bilgisayar' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            <Laptop size={18} /> Bilgisayar
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10">
          
          {/* Section 1: Temel Bilgiler */}
          <div className="border border-slate-200 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Temel bilgiler</h3>
            <p className="text-sm text-slate-500 mb-6">Cihaz türünü, marka ve modeli seçin.</p>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-900 mb-3">Cihaz durumu</label>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => setCondition('ikinci_el')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${condition === 'ikinci_el' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                >
                  İkinci el
                </button>
                <button 
                  onClick={() => setCondition('sifir')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${condition === 'sifir' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                >
                  Sıfır (Kapalı kutu)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select 
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-700 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 bg-white appearance-none"
              >
                <option value="">Marka seçin</option>
                <option value="Apple">Apple</option>
                <option value="Samsung">Samsung</option>
                <option value="Xiaomi">Xiaomi</option>
                <option value="Huawei">Huawei</option>
                <option value="Diğer">Diğer</option>
              </select>
              <input 
                type="text" 
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder={`Model (örn: ${deviceType === 'telefon' ? 'iPhone 13 Pro' : deviceType === 'tablet' ? 'iPad Air 5' : 'MacBook Air'})`}
                className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
              />
            </div>
          </div>

          {/* Section 2: Teknik Bilgiler */}
          <div className="border border-slate-200 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Teknik bilgiler</h3>
            <p className="text-sm text-slate-500 mb-6">Temel donanım ve bağlantı bilgilerini girin.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deviceType === 'telefon' && (
                <>
                  <input type="text" value={memory} onChange={(e) => setMemory(e.target.value)} placeholder="Hafıza (örn: 128GB)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                  <input type="text" value={ram} onChange={(e) => setRam(e.target.value)} placeholder="RAM (örn: 8GB)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                </>
              )}
              {deviceType === 'tablet' && (
                <>
                  <select value={memory} onChange={(e) => setMemory(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-700 focus:outline-none focus:border-slate-400 bg-white appearance-none">
                    <option value="">Hafıza seçin</option>
                    <option value="64GB">64GB</option>
                    <option value="128GB">128GB</option>
                    <option value="256GB">256GB</option>
                    <option value="512GB">512GB</option>
                    <option value="1TB">1TB</option>
                  </select>
                  <select value={connectionType} onChange={(e) => setConnectionType(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-700 focus:outline-none focus:border-slate-400 bg-white appearance-none">
                    <option value="">Bağlantı türü</option>
                    <option value="Wi-Fi">Wi-Fi</option>
                    <option value="Wi-Fi + Cellular">Wi-Fi + Cellular</option>
                  </select>
                </>
              )}
              {deviceType === 'bilgisayar' && (
                <>
                  <input type="text" value={processor} onChange={(e) => setProcessor(e.target.value)} placeholder="İşlemci (örn: M1, i7)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                  <input type="text" value={ram} onChange={(e) => setRam(e.target.value)} placeholder="RAM (örn: 16GB)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                  <input type="text" value={storage} onChange={(e) => setStorage(e.target.value)} placeholder="Depolama (örn: 512GB SSD)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                  <input type="text" value={batteryCycle} onChange={(e) => setBatteryCycle(e.target.value)} placeholder="Pil devri (opsiyonel)" className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400" />
                </>
              )}
            </div>
          </div>

          {/* Section 3: Durum */}
          <div className="border border-slate-200 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Durum</h3>
            <p className="text-sm text-slate-500 mb-6">Aksesuar ve kozmetik bilgilerini belirtin.</p>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-900 mb-3">Aksesuarlar</label>
              <div className="flex flex-wrap gap-3">
                {['Kutu Var', 'Fatura Var'].map(acc => (
                  <button 
                    key={acc}
                    onClick={() => toggleAccessory(acc)}
                    className={`px-5 py-2 rounded-xl text-sm transition-colors border ${accessories.includes(acc) ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                  >
                    {acc}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">Kozmetik durum / hatalar</label>
              <div className="flex flex-wrap gap-3">
                {(deviceType === 'telefon' ? [
                  'Ön cam çatlak', 'Arka kapak kırık', 'Kasa ezik / çizik', 'Pil servis uyarısı'
                ] : deviceType === 'tablet' ? [
                  'Ekran lekeli', 'Menteşe gevşek', 'Kalem eksik', 'Şarj almıyor'
                ] : [
                  'Ekran lekeli', 'Menteşe gevşek', 'Pil uyarısı veriyor', 'Klavye tuşu eksik', 'Kasa vuruk'
                ]).map(dmg => (
                  <button 
                    key={dmg}
                    onClick={() => toggleDamage(dmg)}
                    className={`px-5 py-2 rounded-xl text-sm transition-colors border ${damages.includes(dmg) ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                  >
                    {dmg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4: Ek Notlar */}
          <div className="border border-slate-200 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Ek notlar</h3>
            <p className="text-sm text-slate-500 mb-4">Garanti, tamir geçmişi veya bilmemiz gereken başka bir detay varsa yazın.</p>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Örn: Garantisi 3 ay daha devam ediyor..."
              className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button 
              onClick={handleWhatsAppSubmit}
              className="w-full md:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-colors shadow-sm"
            >
              WhatsApp ile teklif al
            </button>
          </div>

        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Süreç nasıl işler?</h2>
            <p className="text-slate-500">Formu gönderin, cihazı birlikte kontrol edelim, ödeme aynı gün tamamlansın.</p>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[50%] top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center justify-between relative">
                <div className="md:w-1/2 md:pr-12 text-center md:text-right mb-6 md:mb-0">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full mb-3">ADIM 01</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Talep bırakın</h3>
                  <p className="text-slate-500 text-sm">Marka, model ve cihaz durumu bilgisini gönderin.</p>
                </div>
                <div className="absolute left-[50%] -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center text-brand-blue shadow-sm z-10 hidden md:flex">
                  <Search size={20} />
                </div>
                <div className="md:w-1/2 md:pl-12"></div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center justify-between relative">
                <div className="md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="absolute left-[50%] -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center text-brand-blue shadow-sm z-10 hidden md:flex">
                  <MapPin size={20} />
                </div>
                <div className="md:w-1/2 md:pl-12 text-center md:text-left mb-6 md:mb-0">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full mb-3">ADIM 02</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Kontrol edelim</h3>
                  <p className="text-slate-500 text-sm">Cihaz mağazada veya uygun teslimat akışında birlikte kontrol edilir.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center justify-between relative">
                <div className="md:w-1/2 md:pr-12 text-center md:text-right mb-6 md:mb-0">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full mb-3">ADIM 03</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Ödeme yapılsın</h3>
                  <p className="text-slate-500 text-sm">Fiyat netleşince ödeme aynı gün tamamlanır.</p>
                </div>
                <div className="absolute left-[50%] -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center text-brand-blue shadow-sm z-10 hidden md:flex">
                  <CheckCircle2 size={20} />
                </div>
                <div className="md:w-1/2 md:pl-12"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Sıkça sorulan sorular</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border-b border-slate-100 last:border-0`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-sm">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="text-slate-400 flex-shrink-0" size={18} />
                  ) : (
                    <ChevronDown className="text-slate-400 flex-shrink-0" size={18} />
                  )}
                </button>
                
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
