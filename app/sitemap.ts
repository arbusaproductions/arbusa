import type { MetadataRoute } from "next";
import { SITE_ORIGIN, languageAlternates } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/kontakt", "/impressum", "/datenschutz", "/terms", "/en", "/en/imprint", "/en/privacy", "/en/contact", "/en/terms"]
    .map(path => ({ url: SITE_ORIGIN + path, alternates: { languages: languageAlternates(path) } }));
}
