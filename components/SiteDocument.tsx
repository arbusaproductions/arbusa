import "@/app/globals.css";
import { inter } from "@/app/fonts";
import { BRAND, GENERALLINKS } from "@/lib/content";
import { GARAGE, GARAGE_SOCIAL_LINKS } from "@/lib/garage";
import { SITE_ORIGIN } from "@/lib/site";
import LanguageSwitcher from "./LanguageSwitcher";
import type { ReactNode } from "react";

const content = {
  de: {
    name: "Arbusa Productions", home: "/", skip: "Zum Inhalt / Skip to content",
    links: [
      { href: "/impressum", label: "Impressum" },
      { href: "/kontakt", label: "Kontakt" },
      { href: "/datenschutz", label: "Datenschutz" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
  en: {
    name: "Arbusa Garage", home: "/en", skip: "Skip to content",
    links: [
      { href: "/en/imprint", label: "Imprint" },
      { href: "/en/contact", label: "Contact" },
      { href: "/en/privacy", label: "Privacy Policy" },
      { href: "/en/terms", label: "Terms of Service" },
    ],
  },
};

export default function SiteDocument({ locale, children }: { locale: "de" | "en"; children: ReactNode }) {
  const copy = content[locale];
  const profiles = locale === "de" ? GENERALLINKS : GARAGE_SOCIAL_LINKS;
  return (
    <html lang={locale}>
      <body className={`${inter.className} bg-neutral-950 text-white antialiased min-h-screen flex flex-col`}>
        <a href="#content" className="skip-link">{copy.skip}</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization", name: copy.name,
          legalName: "Arbusa Productions GbR",
          url: locale === "de" ? SITE_ORIGIN : SITE_ORIGIN + copy.home,
          logo: SITE_ORIGIN + (locale === "en" ? GARAGE.avatar : BRAND.avatar),
          sameAs: profiles.flatMap(link => link.href ? [link.href] : []),
        }).replace(/</g, "\\u003c") }} />
        <div className="flex-1">{children}</div>
        <footer className="mt-10 border-t border-white/10 py-6 text-center text-sm text-neutral-400">
          <div className="mb-2">
            {copy.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 && <span>·</span>}
                <a href={link.href} className="hover:underline mx-2">{link.label}</a>
              </span>
            ))}
          </div>
          <p className="mb-2">© {new Date().getFullYear()} {BRAND.title}</p>
          <LanguageSwitcher locale={locale} />
        </footer>
      </body>
    </html>
  );
}
