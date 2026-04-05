import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2, Smartphone, HardDrive, Activity } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';

const BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'Huawei', 'Oppo'];

const APPLE_MODELS = [
  'iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max',
  'iPhone 12 Mini', 'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max',
  'iPhone 13 Mini', 'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max',
  'iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max',
  'iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max',
  'iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max',
  'iPhone 17', 'iPhone 17 Plus', 'iPhone 17 Pro', 'iPhone 17 Pro Max',
];

const STORAGES = ['64GB', '128GB', '256GB', '512GB', '1TB'];
const CONDITIONS = ['Kusursuz (Çiziksiz)', 'İyi (Kılcal Çizikler)', 'Orta (Belirgin Çizikler/Vuruklar)', 'Kötü (Ekran/Kasa Kırık)'];

export const AIPricingWidget = ({ variant = 'default' }: { variant?: 'default' | 'hero' }) => {
  const [brand, setBrand] = useState('Apple');
  const [model, setModel] = useState('iPhone 13');
  const [storage, setStorage] = useState('128GB');
  const [condition, setCondition] = useState('İyi (Kılcal Çizikler)');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ minPrice: number, maxPrice: number, explanation: string } | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Fetch the latest prompt from settings
      let promptTemplate = `Sen Hira İletişim (İzmir) için çalışan uzman bir ikinci el telefon değerleme asistanısın.
Müşteri şu cihazı satmak istiyor:
Marka: {brand}
Model: {model}
Hafıza: {storage}
Kozmetik Durum: {condition}

Lütfen bu cihazın güncel Türkiye ikinci el piyasasına göre Hira İletişim'in müşteriden "alım fiyatı" aralığını tahmin et. 
Fiyatlar TL cinsinden olmalı. 
Ayrıca fiyatı neden bu şekilde belirlediğine dair kısa ve ikna edici bir açıklama yaz (müşteriye hitaben).`;

      try {
        const settingsRes = await fetch('/api/settings');
        if (settingsRes.ok) {
          const settings = await settingsRes.json();
          if (settings.aiPricingPrompt) {
            promptTemplate = settings.aiPricingPrompt;
          }
        }
      } catch (e) {
        console.error("Failed to fetch settings, using default prompt", e);
      }

      const prompt = promptTemplate
        .replace('{brand}', brand)
        .replace('{model}', model)
        .replace('{storage}', storage)
        .replace('{condition}', condition);

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              minPrice: { type: Type.NUMBER, description: "Minimum alım fiyatı (TL)" },
              maxPrice: { type: Type.NUMBER, description: "Maksimum alım fiyatı (TL)" },
              explanation: { type: Type.STRING, description: "Fiyatlandırma açıklaması (Müşteriye hitaben, samimi ve profesyonel)" }
            },
            required: ["minPrice", "maxPrice", "explanation"]
          }
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        setResult(data);
      }
    } catch (err) {
      console.error(err);
      setError('Fiyat hesaplanırken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const isHero = variant === 'hero';

  return (
    <div className={`bg-brand-dark border border-white/10 rounded-3xl overflow-hidden ${isHero ? '' : 'max-w-2xl mx-auto shadow-2xl'}`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-brand-blue/20 rounded-xl flex items-center justify-center text-brand-blue">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Hızlı Teklif AI</h3>
            <p className="text-slate-400 text-xs">Yapay zeka ile saniyeler içinde değerinde fiyat alın.</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {/* Brand & Model */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 font-medium mb-1.5 block">Marka</label>
              <select 
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors"
              >
                {BRANDS.map(b => <option key={b} value={b} className="bg-brand-dark">{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-medium mb-1.5 block">Model</label>
              <select 
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors"
              >
                {brand === 'Apple' ? (
                  APPLE_MODELS.map(m => <option key={m} value={m} className="bg-brand-dark">{m}</option>)
                ) : (
                  <option value="Diğer" className="bg-brand-dark">Diğer Modeller</option>
                )}
              </select>
            </div>
          </div>

          {/* Storage & Condition */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 font-medium mb-1.5 block">Hafıza</label>
              <select 
                value={storage}
                onChange={(e) => setStorage(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors"
              >
                {STORAGES.map(s => <option key={s} value={s} className="bg-brand-dark">{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-medium mb-1.5 block">Durum</label>
              <select 
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors"
              >
                {CONDITIONS.map(c => <option key={c} value={c} className="bg-brand-dark">{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <button 
          onClick={handleCalculate}
          disabled={loading}
          className="w-full bg-brand-blue hover:bg-blue-600 text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Hesaplanıyor...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Yapay Zeka ile Fiyat Al
            </>
          )}
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}
      </div>

      {/* Result Area */}
      {result && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white/5 border-t border-white/10 p-6"
        >
          <div className="text-center mb-4">
            <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Tahmini Alım Değeri</div>
            <div className="text-3xl font-bold text-emerald-400">
              {result.minPrice.toLocaleString('tr-TR')} ₺ - {result.maxPrice.toLocaleString('tr-TR')} ₺
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5">
            {result.explanation}
          </p>
          <div className="mt-4 flex gap-3">
            <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg text-sm font-bold transition-colors">
              WhatsApp'tan Sat
            </button>
            <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-lg text-sm font-bold transition-colors">
              Mağazaya Yol Tarifi
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
