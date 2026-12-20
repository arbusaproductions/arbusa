import Image from "next/image";
import type { Partner } from "@/lib/partner";

export default function AffiliateCard({
  id,
  title,
  description,
  href,
  buttonLabel,
  discountCode,
  disclosure,
  locale, kind, logo, offers,
}: Partner & { locale: "de" | "en" }) {
  const en = locale === "en";
  return (
    <article
      id={id}
      lang={locale}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-3xl
        bg-white/[0.06] border border-white/10
        min-w-0 px-6 py-6 text-left
        shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
    >
      {logo && <div aria-hidden="true" className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-green-500/10 blur-3xl" />}
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-[0.2em] text-green-400">
            {en ? "Advertisement" : "Werbung"}
            {kind === "affiliate" && (en ? " / Affiliate link" : " / Affiliate-Link")}
          </p>
          <h3 id={`${id}-title`} className="mt-2 text-xl font-extrabold text-white">
            {title}
          </h3>
        </div>
        {logo && (
          <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 p-2 ring-1 ring-white/10">
            <Image src={logo} alt="" width={261} height={68} className="h-full w-full object-contain" />
          </div>
        )}
      </div>
      <p className="mt-4 text-sm leading-6 text-neutral-300">
        {description}
      </p>
      {offers?.length ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {offers.map(offer => (
            <li key={offer} className="max-w-full rounded-full bg-white/10 px-3 py-1 text-xs leading-5 text-neutral-300">{offer}</li>
          ))}
        </ul>
      ) : null}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1
          rounded-2xl border border-white/15 bg-white/10 px-5 py-3
          text-sm font-bold text-white hover:bg-white/15
          hover:border-green-500/40 transition-colors
          focus-visible:outline focus-visible:outline-2
          focus-visible:outline-offset-4 focus-visible:outline-green-400"
      >
        <span>{buttonLabel} <span className="ml-2" aria-hidden="true">→</span></span>
        {discountCode && <span className="inline-flex max-w-full flex-wrap justify-center items-center gap-2">
          <span className="text-xs font-normal text-neutral-400">{en ? "DISCOUNT CODE:" : "RABATTCODE:"}</span>
          <span className="font-extrabold tracking-wider text-green-400">{discountCode}</span>
        </span>}
        <span className="sr-only">{en ? " (opens in a new tab)" : " (öffnet in einem neuen Tab)"}</span>
      </a>
      {disclosure && (
        <p className="mt-3 text-xs leading-5 text-neutral-400">
          {disclosure}
        </p>
      )}
    </article>
  );
}
