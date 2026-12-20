export const SITE_ORIGIN = "https://arbusaproductions.com";

export const LANGUAGE_ROUTES = [
  { de: "/", en: "/en" },
  { de: "/impressum", en: "/en/imprint" },
  { de: "/datenschutz", en: "/en/privacy" },
  { de: "/kontakt", en: "/en/contact" },
  { de: "/terms", en: "/en/terms" },
] as const;

export function languageAlternates(path: string) {
  const routes = LANGUAGE_ROUTES.find(route => route.de === path || route.en === path);
  if (!routes) return undefined;
  return { de: SITE_ORIGIN + routes.de, en: SITE_ORIGIN + routes.en };
}
