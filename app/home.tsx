"use client";

import Image from "next/image";
import AffiliateCard from "@/components/AffiliateCard";
import Link from "next/link";
import { BRAND, GENERALLINKS } from "@/lib/content";
import BrandHeader from "@/components/BrandHeader";
import useYouTubeCount from "@/lib/useYouTubeCount";
import useInstagramCount from "@/lib/useInstagramCount";
import useTikTokCount from "@/lib/useTikTokCount";
import useFacebookCount from "@/lib/useFacebookCount";
import useSnapchatCount from "@/lib/useSnapchatCount";
import { useCountUp } from "@/lib/useCountUp";




export default function Home() {
  // YouTube: live
  const ytCount = useYouTubeCount();
  const ytAnimated = useCountUp(ytCount ?? 0);

  // TikTok: live
  const tiktokCount = useTikTokCount();
  const tiktokAnimated = useCountUp(tiktokCount ?? 0);

  // Instagram: live
  const instaCount = useInstagramCount();
  const instaAnimated = useCountUp(instaCount ?? 0);

  // Facebook: live
  const facebookCount = useFacebookCount();
  const facebookAnimated = useCountUp(facebookCount ?? 0);
  const snapchatCount = useSnapchatCount();
  const snapchatAnimated = useCountUp(snapchatCount ?? 0);

  return (
    <main id="content" lang="de" className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-xl text-center space-y-8">
        <BrandHeader title={BRAND.title} bio={BRAND.bio} squareAvatar unoptimizedAvatar>
          <p className="text-neutral-400 text-sm">
            Business inquiries:{" "}
            <a
              href="mailto:arbusa.productions@gmail.com"
              className="text-neutral-200 hover:text-white underline-offset-4 hover:underline"
            >
              arbusa.productions@gmail.com
            </a>
          </p>
        </BrandHeader>

        <nav aria-label="Social media profiles" className="social-links grid gap-3">
          {GENERALLINKS.map((link) => {
            const counts: Record<string, [number | null, number]> = {
              TikTok: [tiktokCount, tiktokAnimated], Instagram: [instaCount, instaAnimated],
              YouTube: [ytCount, ytAnimated], Facebook: [facebookCount, facebookAnimated], Snapchat: [snapchatCount, snapchatAnimated],
            };
            const [value, animated] = counts[link.label] ?? [null, 0];
            return <Link key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
              className="social-link grid items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-base font-medium ring-1 ring-white/10 hover:bg-white/15 hover:ring-emerald-500/40 transition">
              <span className="social-label flex items-center justify-center gap-2 min-w-0"><Image src={link.icon} alt="" width={20} height={20} /><span>{link.label}</span></span>
              {typeof value === "number" && <span className="social-count rounded-full px-3 py-1 text-sm font-extrabold tabular-nums text-black bg-red-500 border border-green-500 shadow-[0_0_6px_#22c55e]">
                <span aria-hidden="true">{animated.toLocaleString("de-DE")}</span>
                <span className="sr-only">{value.toLocaleString("de-DE")} {link.label === "YouTube" ? "subscribers" : "followers"}</span>
              </span>}
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>;
          })}
        </nav>

        {/* Partners & Deals */}
        <section className="pt-4">
          <div className="mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide text-white">
              <span aria-hidden="true">🔥 </span>PARTNERS &amp; DEALS<span aria-hidden="true"> 🔥</span>
            </h2>

            <p className="mt-2 text-sm text-neutral-400">
              Brands &amp; products featured by Arbusa Productions
            </p>
          </div>

          <div className="grid gap-4">
            <AffiliateCard
              id="flashforge"
              title="Flashforge Creator 5 Pro"
              description="Für unseren Motorschlitten haben wir mit dem Flashforge Creator 5 Pro einen mehrfarbigen Getränkehalter im Wassermelonen-Design gedruckt. Mit unserem Rabattcode sparst du beim Kauf des Druckers 10 US-Dollar."
              href="https://flashforge.sjv.io/NGWOOV"
              buttonLabel="10 US-Dollar Rabatt sichern"
              discountCode="C5CREATOR10"
              disclosure="Wenn du über unseren Affiliate-Link kaufst, können wir eine Provision erhalten."
            />

            <AffiliateCard
              id="yozmasport"
              title="YozmaSport – Electric Dirt Bikes"
              description="Entdecke die elektrischen Dirtbikes von YozmaSport! Wir testen das Yozma IN10 Electric Dirt Bike auch in unseren eigenen Projekten. Mit unserem Rabattcode ARBUSA kannst du bei deiner Bestellung sparen."
              href="https://eu.yozmasport.com/?ref=ARBUSA"
              buttonLabel="YozmaSport entdecken"
              discountCode="ARBUSA"
              disclosure="Wenn du über unseren Link etwas kaufst, erhalten wir möglicherweise eine Provision. Für dich entstehen dadurch keine zusätzlichen Kosten."
            />

            {/* MOVIBA Partnership */}
            <div
              lang="de"
              className="relative overflow-hidden rounded-3xl
                bg-white/[0.06] border border-white/10
                px-6 py-6 text-left
                shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            >
              <div
                className="absolute -right-12 -top-12 h-32 w-32
                  rounded-full bg-green-500/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.2em] text-green-400">
                      WERBUNG
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-white">
                      MOVIBA × ARBUSA
                    </h3>
                  </div>
                  <div className="flex h-12 w-20 shrink-0 items-center justify-center
                    rounded-2xl bg-white/10 p-2 ring-1 ring-white/10">
                    <Image
                      src="/icons/moviba.svg"
                      alt="MOVIBA-Logo"
                      width={261}
                      height={68}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-neutral-300">
                  Spare beim Kauf eines Elektrobikes bei MOVIBA mit dem Rabattcode ARBUSA. Wenn du unseren Code nutzt, erhalten wir eine Provision.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300">
                    200 € – Altis
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300">
                    100 € – 79 Bike
                  </span>
                  <span className="max-w-full rounded-full bg-white/10 px-3 py-1 text-xs leading-5 text-neutral-300">
                    50 € – Sur-Ron · Talaria · E Ride · Rerode
                  </span>
                </div>

                <a
                  href="https://moviba.shop/"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1
                    rounded-2xl border border-white/15 bg-white/10 px-5 py-3
                    text-sm font-bold text-white hover:bg-white/15
                    hover:border-green-500/40 transition-colors
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-4 focus-visible:outline-green-400"
                >
                  <span>ZUM MOVIBA-SHOP <span className="ml-2" aria-hidden="true">→</span></span>
                  <span className="inline-flex items-center gap-2">
                    <span className="text-xs font-normal text-neutral-400">RABATTCODE:</span>
                    <span className="font-extrabold tracking-wider text-green-400">ARBUSA</span>
                  </span>
                  <span className="sr-only"> (öffnet in einem neuen Tab)</span>
                </a>
                <p className="mt-3 text-xs leading-5 text-neutral-400">
                  Die Rabatte gelten für alle Modelle der genannten Marken und sind unbefristet. Der Kauf erfolgt direkt bei MOVIBA.
                </p>
              </div>
            </div>

            {/* Dummy Partner */}
            <div
              className="relative overflow-hidden rounded-3xl
                bg-white/[0.06] border border-white/10
                px-6 py-6 text-left
                shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            >
              {/* Subtle glow */}
              <div
                className="absolute -right-12 -top-12 h-32 w-32
                  rounded-full bg-green-500/10 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold tracking-[0.2em] text-green-400">
                      FEATURED PARTNER
                    </p>

                    <h3 className="mt-2 text-xl font-extrabold text-white">
                      YOUR BRAND × ARBUSA
                    </h3>
                  </div>

                  <div
                    className="flex h-12 w-12 shrink-0 items-center
                      justify-center rounded-2xl bg-white/10
                      text-2xl ring-1 ring-white/10"
                  >
                    🤝
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-neutral-300">
                  Your products could be featured here and integrated into
                  authentic Arbusa DIY builds and videos.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span
                    className="rounded-full bg-white/10
                      px-3 py-1 text-xs text-neutral-300"
                  >
                    Product Integration
                  </span>

                  <span
                    className="rounded-full bg-white/10
                      px-3 py-1 text-xs text-neutral-300"
                  >
                    DIY Content
                  </span>

                  <span
                    className="rounded-full bg-white/10
                      px-3 py-1 text-xs text-neutral-300"
                  >
                    Multi-Platform
                  </span>
                </div>

                <div
                  className="mt-5 flex w-full items-center justify-center
                    rounded-2xl border border-dashed border-white/20
                    bg-white/[0.03] px-5 py-3
                    text-sm font-bold text-neutral-400"
                >
                  YOUR DEAL COULD BE HERE
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work With Us */}
        <section className="pt-4 pb-6">
          <div className="mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide text-white">
              <span aria-hidden="true">🤝 </span>WORK WITH US<span aria-hidden="true"> 🤝</span>
            </h2>

            <p className="mt-2 text-sm leading-6 text-neutral-400">
              Looking for authentic product placement instead of another generic
              ad?
            </p>
          </div>

          <div className="grid gap-3 text-left">
            {/* Authentic DIY */}
            <div
              className="rounded-2xl bg-white/[0.06]
                border border-white/10 p-4"
            >
              <div className="flex gap-4">
                <div aria-hidden="true" className="text-2xl">🔧</div>

                <div>
                  <h3 className="font-bold text-white">
                    Authentic DIY Integration
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-neutral-400">
                    We integrate products naturally into real builds and
                    projects instead of creating generic advertisements.
                  </p>
                </div>
              </div>
            </div>

            {/* Multi Platform */}
            <div
              className="rounded-2xl bg-white/[0.06]
                border border-white/10 p-4"
            >
              <div className="flex gap-4">
                <div aria-hidden="true" className="text-2xl">📱</div>

                <div>
                  <h3 className="font-bold text-white">Multi-Platform Reach</h3>

                  <p className="mt-1 text-sm leading-5 text-neutral-400">
                    Arbusa content reaches audiences across TikTok, Instagram,
                    YouTube, Facebook and Snapchat.
                  </p>
                </div>
              </div>
            </div>

            {/* Organic Views */}
            <div
              className="rounded-2xl bg-white/[0.06]
                border border-white/10 p-4"
            >
              <div className="flex gap-4">
                <div aria-hidden="true" className="text-2xl">🚀</div>

                <div>
                  <h3 className="font-bold text-white">
                    DIY Builds &amp; Videos
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-neutral-400">
                    We share our DIY builds and projects across our social media channels.
                  </p>
                </div>
              </div>
            </div>

            {/* Creative Product Placement */}
            <div
              className="rounded-2xl bg-white/[0.06]
                border border-white/10 p-4"
            >
              <div className="flex gap-4">
                <div aria-hidden="true" className="text-2xl">💡</div>

                <div>
                  <h3 className="font-bold text-white">
                    Creative Product Placement
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-neutral-400">
                    We build integrations around the product, our projects and
                    the content our audience actually wants to watch.
                  </p>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div
              className="rounded-2xl bg-white/[0.06]
                border border-white/10 p-4"
            >
              <div className="flex gap-4">
                <div aria-hidden="true" className="text-2xl">💰</div>

                <div>
                  <h3 className="font-bold text-white">
                    Fair &amp; Transparent Pricing
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-neutral-400">
                    Straightforward cooperation with clear deliverables and
                    transparent pricing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cooperation Contact */}
          <div
            className="mt-6 rounded-3xl bg-white/[0.06]
              border border-white/10 px-5 py-6 text-center"
          >
            <h3 className="text-lg font-extrabold text-white">
              Interested in working with Arbusa Productions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-400">
              Tell us about your brand, product and collaboration idea.
            </p>

            <a
              href="mailto:arbusa.productions@gmail.com?subject=Cooperation%20with%20Arbusa%20Productions"
              className="mt-5 flex w-full items-center justify-center gap-2
                rounded-2xl bg-white/10
                border border-white/15
                px-5 py-4
                text-sm md:text-base font-bold text-white
                hover:bg-white/15 hover:border-green-500/40
                hover:scale-[1.01]
                transition-all duration-200"
            >
              <span aria-hidden="true">✉️</span>
              <span className="min-w-0 break-all">arbusa.productions@gmail.com</span>
            </a>

            <p className="mt-3 text-xs text-neutral-400">
              Send us an email and we&apos;ll get back to you.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}
