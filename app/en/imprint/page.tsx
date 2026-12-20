import Link from "next/link";
import EnglishLegalPage from "@/components/EnglishLegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Imprint | Arbusa Garage", "/en/imprint",
  "Legal information and contact details for Arbusa Productions GbR, operator of Arbusa Garage.");

export default function Imprint() {
  return (
    <EnglishLegalPage title="Imprint">
      <p>English version of the <Link prefetch={false} href="/impressum" hrefLang="de">German imprint</Link>.</p>
      <section>
        <h2>Information pursuant to section 5 DDG</h2>
        <p>
          Arbusa Productions GbR<br />
          c/o Impressumservice Dein-Impressum, Stettiner Str. 41<br />
          35410 Hungen<br />
          Germany
        </p>
      </section>
      <section>
        <h2>Represented by</h2>
        <p>Richard Petrauskas and Thomas Petrauskas</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Email: <a href="mailto:richard@arbusaproductions.com">richard@arbusaproductions.com</a><br />
          Contact form: <Link prefetch={false} href="/en/contact">www.arbusaproductions.com/en/contact</Link>
        </p>
      </section>
      <section>
        <h2>VAT identification number</h2>
        <p>
          VAT identification number pursuant to section 27a UStG in conjunction with section 5(1), no. 6 DDG<br />
          DE464425408
        </p>
      </section>
      <section>
        <h2>Person responsible for content</h2>
        <p>
          Person responsible for journalistic and editorial content pursuant to section 18(2) MStV<br />
          Richard Petrauskas<br />
          c/o Impressumservice Dein-Impressum, Stettiner Str. 41<br />
          35410 Hungen<br />
          Germany
        </p>
      </section>
      <section>
        <h2>Consumer dispute resolution</h2>
        <p>We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board (section 36 VSBG).</p>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>Information about how we handle your personal data is available in our <Link prefetch={false} href="/en/privacy">Privacy Policy</Link>.</p>
      </section>
    </EnglishLegalPage>
  );
}
