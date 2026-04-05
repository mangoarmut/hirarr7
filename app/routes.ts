import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("hizmetler", "routes/hizmetler.tsx"),
  route("cihazini-sat", "routes/cihazini-sat.tsx"),
  route("fiyat-ogren", "routes/fiyat-ogren.tsx"),
  route("blog", "routes/blog._index.tsx"),
  route("blog/:slug", "routes/blog.$slug.tsx"),
  route("urunler", "routes/urunler.tsx"),
  route("api/feed.xml", "routes/api.feed.xml.tsx"),
  route("api/business-hours", "routes/api.business-hours.ts"),
  route("api/settings", "routes/api.settings.ts"),
  route("urun/:slug", "routes/urun.$slug.tsx"),
  route("admin", "routes/admin.tsx"),
] satisfies RouteConfig;
