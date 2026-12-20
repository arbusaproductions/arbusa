type AffiliateCardProps = {
  id: string;
  title: string;
  description: string;
  href: string;
  buttonLabel: string;
  discountCode: string;
  disclosure?: string;
};

export default function AffiliateCard({
  id,
  title,
  description,
  href,
  buttonLabel,
  discountCode,
  disclosure,
}: AffiliateCardProps) {
  return (
    <article
      id={id}
      lang="de"
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-3xl
        bg-white/[0.06] border border-white/10
        px-6 py-6 text-left
        shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
    >
      <p className="text-xs font-bold tracking-[0.2em] text-green-400">
        Werbung / Affiliate-Link
      </p>
      <h3 id={`${id}-title`} className="mt-2 text-xl font-extrabold text-white">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-6 text-neutral-300">
        {description}
      </p>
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
        <span className="inline-flex items-center gap-2">
          <span className="text-xs font-normal text-neutral-400">RABATTCODE:</span>
          <span className="font-extrabold tracking-wider text-green-400">{discountCode}</span>
        </span>
        <span className="sr-only"> (öffnet in einem neuen Tab)</span>
      </a>
      {disclosure && (
        <p className="mt-3 text-xs leading-5 text-neutral-400">
          {disclosure}
        </p>
      )}
    </article>
  );
}
