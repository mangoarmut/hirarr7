import fs from "fs";
import path from "path";

const SETTINGS_FILE = path.join(process.cwd(), "app", "data", "settings.json");

const DEFAULT_PROMPT = `Sen Hira İletişim (İzmir) için çalışan uzman bir ikinci el telefon değerleme asistanısın.
Müşteri şu cihazı satmak istiyor:
Marka: {brand}
Model: {model}
Hafıza: {storage}
Kozmetik Durum: {condition}

Lütfen bu cihazın güncel Türkiye ikinci el piyasasına göre Hira İletişim'in müşteriden "alım fiyatı" aralığını tahmin et. 
Fiyatlar TL cinsinden olmalı. 
Ayrıca fiyatı neden bu şekilde belirlediğine dair kısa ve ikna edici bir açıklama yaz (müşteriye hitaben).`;

export async function loader() {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = fs.readFileSync(SETTINGS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading settings:", error);
  }
  
  return { aiPricingPrompt: DEFAULT_PROMPT };
}
