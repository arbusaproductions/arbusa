import type { Metadata } from "next";
import { SITE_ORIGIN, languageAlternates } from "./site";
import { GARAGE } from "./garage";
import { BRAND } from "./content";
export function pageMetadata(title: string, path: string, description: string): Metadata {
  const url = SITE_ORIGIN + path;
  const english = path === "/en" || path.startsWith("/en/");
  const siteName = english ? "Arbusa Garage" : "Arbusa Productions";
  const languages = languageAlternates(path);
  return {
    title, description,
    alternates: { canonical: url, languages },
    openGraph: {
      title, description, url, type: "website", siteName,
      locale: english ? "en_GB" : "de_DE",
      alternateLocale: languages ? [english ? "de_DE" : "en_GB"] : undefined,
      images: [{
        url: english ? GARAGE.avatar : BRAND.avatar,
        width: english ? 1672 : 1254, height: english ? 941 : 1254, alt: siteName,
      }],
    },
    twitter: { card: "summary", title, description, images: [english ? GARAGE.avatar : BRAND.avatar] },
  };
}
