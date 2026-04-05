import type { Route } from "../+types/routes";

export async function loader({ context }: Route.LoaderArgs) {
  // Not: Gerçek ortamda GMBApiClient kullanılarak KV'den veya API'den çekilecek.
  // const gmb = new GMBApiClient(context.cloudflare.env);
  // const hours = await gmb.getBusinessHours();

  // Şimdilik GMB'den dönen örnek 'regularHours' verisi simülasyonu
  const currentHour = new Date().getHours();
  const currentDay = new Date().getDay(); // 0: Pazar, 1: Pazartesi...

  // Basit bir açık/kapalı mantığı (Örn: 09:00 - 20:00 arası açık)
  const isOpen = currentHour >= 9 && currentHour < 20 && currentDay !== 0; // Pazar kapalı varsayalım
  
  let text = "";
  if (isOpen) {
    text = "Şu an Açık - Kapanış: 20:00";
  } else {
    text = currentDay === 0 ? "Şu an Kapalı - Açılış: Pazartesi 09:00" : "Şu an Kapalı - Açılış: Yarın 09:00";
  }

  return Response.json({ 
    isOpen, 
    text,
    // GMB formatında ham veri (İleride detaylı parse etmek için)
    rawHours: {
      periods: [
        { openDay: "MONDAY", openTime: "09:00", closeDay: "MONDAY", closeTime: "20:00" },
        { openDay: "TUESDAY", openTime: "09:00", closeDay: "TUESDAY", closeTime: "20:00" },
        // ...
      ]
    }
  });
}
