import { absUrl } from "@/lib/seo";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absUrl("/sitemap.xml"),
    host: absUrl("/"),
  };
}
