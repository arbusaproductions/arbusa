import Link from "next/link";
export default function TermsContent({ privacyHref = "/datenschutz", imprintHref = "/impressum", imprintLabel = "Impressum" }: {
  privacyHref?: string; imprintHref?: string; imprintLabel?: string;
}) {
  return (
    <main id="content" lang="en" className="min-h-screen bg-neutral-950 text-white px-6 py-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="text-3xl font-bold">Terms of Service</h1>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Operator</h2>

          <p>This website is operated by:</p>

          <p>
            Arbusa Productions GbR
            <br />
            c/o Impressumservice Dein-Impressum, Stettiner Str. 41
            <br />
            35410 Hungen
            <br />
            Germany
          </p>

          <p>Represented by Richard Petrauskas and Thomas Petrauskas.</p>

          <p>
            Business enquiries{" "}
            <a
              href="mailto:business@arbusaproductions.com"
              className="underline hover:text-emerald-400"
            >
              business@arbusaproductions.com
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Purpose of this website</h2>

          <p>
            Arbusa Productions and Arbusa Garage provide information about our content, projects
            and social media channels.
          </p>

          <p>
            The website may also display publicly available statistics relating
            to our own social media accounts, such as follower or subscriber
            counts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. TikTok integration</h2>

          <p>
            This website may use the TikTok for Developers API to retrieve
            information relating to the official TikTok account of Arbusa
            Productions.
          </p>

          <p>
            The integration is used in particular to retrieve and display the
            current follower count of our own TikTok account on this website.
          </p>

          <p>
            TikTok account access is authorized through TikTok&apos;s official
            authorization mechanisms. We do not request TikTok permissions that
            are not required for the functionality provided by this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Availability</h2>

          <p>
            We aim to keep this website and its functions available and
            accurate. However, we cannot guarantee uninterrupted availability or
            that information obtained from third-party services is always
            complete, current or error-free.
          </p>

          <p>
            Functions may temporarily be unavailable due to maintenance,
            technical problems, changes to third-party APIs or circumstances
            outside our control.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            5. External services and links
          </h2>

          <p>
            Our website contains links to third-party websites and social media
            platforms, including TikTok, Instagram and YouTube.
          </p>

          <p>
            Once you leave our website, the terms and privacy policies of the
            respective third-party provider apply. Advertising and affiliate links
            are labelled. We may earn a commission when you use a link or discount
            code. The shop sets the offer terms and handles your purchase.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Acceptable use</h2>

          <p>
            You may not misuse this website, attempt to interfere with its
            operation, circumvent security measures, perform unauthorized
            automated access or use the website for unlawful purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Intellectual property</h2>

          <p>
            Unless otherwise stated, the content, branding, graphics and other
            materials created by Arbusa Productions on this website are
            protected by applicable intellectual property laws.
          </p>

          <p>
            Third-party trademarks, logos and platform names remain the property
            of their respective owners.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Liability</h2>

          <p>
            Liability is governed by applicable law. Nothing in these Terms is
            intended to exclude or limit liability where such exclusion or
            limitation would not be permitted by law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Privacy</h2>

          <p>
            Information about how we process personal data can be found in our{" "}
            <Link prefetch={false} href={privacyHref} className="underline hover:text-emerald-400">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">10. Legal information</h2>

          <p>
            Further mandatory legal information about the operator of this
            website can be found in our{" "}
            <Link prefetch={false} href={imprintHref} className="underline hover:text-emerald-400">
              {imprintLabel}
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">11. Changes to these Terms</h2>

          <p>
            We may update these Terms of Service if the functionality of the
            website, the services used or legal requirements change.
          </p>

          <p>Last updated on 20 December 2026</p>
        </section>
      </div>
    </main>
  );
}
