import type { Route } from "../+types/routes";

export async function loader({ request, context }: Route.LoaderArgs) {
  // Cloudflare D1 veritabanından ürünleri çek
  // Not: context.cloudflare.env.DB ile D1'e erişilir
  const db = (context as any).cloudflare?.env?.DB;
  
  let products = [];
  
  if (db) {
    const { results } = await db.prepare("SELECT * FROM products WHERE availability = 'in_stock'").all();
    products = results;
  } else {
    // Geliştirme ortamı için Mock Data
    products = [
      {
        id: "PROD-001",
        title: "Apple iPhone 13 128GB - İkinci El (Kusursuz)",
        description: "Hira İletişim garantili, çiziksiz, pil sağlığı %95 iPhone 13.",
        link: "iphone-13-128gb",
        image_link: "https://hirailetisim.com/cdn-cgi/imagedelivery/r2-image-id/public",
        price: 24500,
        currency: "TRY",
        condition: "used",
        brand: "Apple",
        availability: "in_stock",
        google_product_category: "267" // Cep Telefonları
      }
    ];
  }

  const baseUrl = "https://hirailetisim.com/urun";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Hira İletişim Ürün Kataloğu</title>
    <link>https://hirailetisim.com</link>
    <description>İzmir Karşıyaka İkinci El ve Sıfır Telefon Alım Satım</description>
    ${products.map((p: any) => `
    <item>
      <g:id>${p.id}</g:id>
      <g:title><![CDATA[${p.title}]]></g:title>
      <g:description><![CDATA[${p.description}]]></g:description>
      <g:link>${baseUrl}/${p.link}</g:link>
      <g:image_link>${p.image_link}</g:image_link>
      <g:price>${p.price} ${p.currency || 'TRY'}</g:price>
      <g:condition>${p.condition}</g:condition>
      <g:availability>${p.availability}</g:availability>
      <g:brand><![CDATA[${p.brand}]]></g:brand>
      ${p.google_product_category ? `<g:google_product_category>${p.google_product_category}</g:google_product_category>` : ''}
    </item>`).join('')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600", // 1 saat Edge Cache
    },
  });
}
