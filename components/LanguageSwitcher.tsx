"use client";

import { usePathname } from "next/navigation";
import { LANGUAGE_ROUTES } from "@/lib/site";

export default function LanguageSwitcher({ locale }: { locale: "de" | "en" }) {
  const pathname = usePathname();
  const routes = LANGUAGE_ROUTES.find(route => route.de === pathname || route.en === pathname)
    ?? LANGUAGE_ROUTES[0];
  const otherLocale = locale === "de" ? "en" : "de";
  return (
    <nav aria-label={locale === "de" ? "Sprache" : "Language"} className="mt-3 flex justify-center items-center gap-2 text-xs">
      <span aria-current="true" className="text-neutral-200">{locale.toUpperCase()}</span>
      <span aria-hidden="true">/</span>
      <a href={routes[otherLocale]} hrefLang={otherLocale}
        aria-label={locale === "de" ? "Switch to English" : "Switch to German"}
        className="rounded px-3 py-3 hover:text-white transition-colors">
        {otherLocale.toUpperCase()}
      </a>
    </nav>
  );
}
