import type { ReactNode } from "react";
import type { Partner } from "@/lib/partner";
import AffiliateCard from "./AffiliateCard";

export default function Partners({ locale, partners, children }: {
  locale: "de" | "en";
  partners: Partner[];
  children?: ReactNode;
}) {
  const garage = locale === "en";
  return (
    <section id="partners" aria-labelledby="partners-title" className="pt-4">
      <div className="mb-5">
        <h2 id="partners-title" className="text-xl min-[380px]:text-2xl md:text-3xl font-extrabold tracking-wide text-white">
          <span aria-hidden="true">🔥 </span>PARTNERS &amp; DEALS<span aria-hidden="true"> 🔥</span>
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          {garage && !partners.length
            ? "There are no active Arbusa Garage deals right now."
            : `Brands & products featured by ${garage ? "Arbusa Garage" : "Arbusa Productions"}`}
        </p>
      </div>
      <div className="grid gap-4">
        {partners.map(partner => <AffiliateCard key={partner.id} locale={locale} {...partner} />)}
        {children}
      </div>
    </section>
  );
}
