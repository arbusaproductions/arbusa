import Link from "next/link";
import EnglishLegalPage from "@/components/EnglishLegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy Policy | Arbusa Garage", "/en/privacy",
  "Information about the processing of personal data on the Arbusa Productions and Arbusa Garage website.");

export default function PrivacyPolicy() {
  return (
    <EnglishLegalPage title="Privacy Policy">
      <p>
        English version of our <Link prefetch={false} href="/datenschutz" hrefLang="de">German privacy policy</Link>.
        This policy also covers the social media counters on our German-language pages.
      </p>
      <section>
        <h2>1. Controller</h2>
        <p>The controller responsible for processing personal data on this website is</p>
        <p>
          Arbusa Productions GbR<br />
          c/o Impressumservice Dein-Impressum, Stettiner Str. 41<br />
          35410 Hungen<br />
          Germany
        </p>
        <p>Represented by Richard Petrauskas and Thomas Petrauskas.</p>
        <p>Email: <a href="mailto:arbusa.productions@gmail.com">arbusa.productions@gmail.com</a></p>
        <p>Further details are available in our <Link prefetch={false} href="/en/imprint">Imprint</Link>.</p>
      </section>
      <section>
        <h2>2. General information about data processing</h2>
        <p>Personal data is information relating to an identified or identifiable natural person. We process personal data only insofar as necessary to provide and secure this website, communicate with you, handle your enquiries or comply with legal obligations.</p>
      </section>
      <section>
        <h2>3. Hosting, delivery and security through Cloudflare</h2>
        <p>This website is delivered and secured using Cloudflare services. The provider is</p>
        <p>Cloudflare, Inc.<br />101 Townsend St<br />San Francisco, CA 94107<br />USA</p>
        <p>In particular, we use Cloudflare DNS, the Cloudflare network and Cloudflare Workers for the technical delivery and security of our website.</p>
        <p>When you visit our website, Cloudflare processes technically necessary data. This may include your IP address, the date and time of access, the requested URL, HTTP method, browser and device information, operating system information, HTTP headers, status codes and technical information about the connection and traffic.</p>
        <p>The processing serves in particular to deliver the website, ensure stability and security, prevent abusive access and attacks, and analyse errors.</p>
        <p>The legal basis is Article 6(1)(f) GDPR. Our legitimate interest is the secure, stable, efficient and reliable delivery of our website and the protection of our IT systems against abuse and attacks.</p>
        <p>Where Cloudflare processes personal data on our behalf, this takes place on the basis of a data processing agreement pursuant to Article 28 GDPR. Cloudflare&apos;s Data Processing Addendum forms part of the contractual terms applicable to the services we use.</p>
        <p>Processing outside the European Union or the European Economic Area, particularly in the USA, cannot be ruled out. Cloudflare bases the relevant data transfers, among other things, on the EU-US Data Privacy Framework and, where necessary, the European Commission&apos;s standard contractual clauses.</p>
        <p>Further information is available in <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare&apos;s privacy policy</a>.</p>
      </section>
      <section>
        <h2>4. Server and Worker logs</h2>
        <p>Cloudflare may process technical log and diagnostic data as part of operating our website. These serve in particular to diagnose errors and monitor the website&apos;s functionality and security.</p>
        <p>This data may include information about the service accessed, the time and outcome of a request, technical request data and error and status information.</p>
        <p>The legal basis is Article 6(1)(f) GDPR. Our legitimate interest is error analysis and the secure, reliable delivery of our website.</p>
        <p>Detailed logging of individual requests in the Worker is disabled. Cloudflare may continue to process technical data for the operation and security of its infrastructure. Our application logs neither message content nor access tokens.</p>
        <p>Cloudflare currently also sets HTTP headers for Network Error Logging (NEL). Browsers that support this feature can send technical reports about connection errors directly to Cloudflare. These may include the affected URL, referrer, time, connection type and error status. According to Cloudflare, the IP address processed when a report is received is processed only temporarily and is not logged in the NEL pipeline. The purpose is to diagnose network disruptions. This processing serves our legitimate interest in an accessible website under Article 6(1)(f) GDPR. Further information is available in <a href="https://developers.cloudflare.com/network-error-logging/" target="_blank" rel="noopener noreferrer">Cloudflare&apos;s NEL documentation</a>.</p>
      </section>
      <section>
        <h2>5. Technically necessary Cloudflare cookies</h2>
        <p>Cloudflare may set technically necessary cookies as part of certain security functions, for example when access to our website is checked by security or bot protection mechanisms.</p>
        <p>These cookies serve exclusively for security, abuse prevention, traffic management or storing the result of a successfully completed security check.</p>
        <p>Where accessing or storing information on your device is strictly necessary for these purposes, this takes place pursuant to section 25(2), no. 2 TDDDG. The associated processing of personal data is based on Article 6(1)(f) GDPR. Our legitimate interest is the security and functionality of our website.</p>
        <p>We currently use no optional analytics, advertising or marketing cookies on this website.</p>
      </section>
      <section>
        <h2>6. Contact by email</h2>
        <p>If you contact us by email, we process the personal data you provide to handle and respond to your enquiry.</p>
        <p>The legal basis is Article 6(1)(f) GDPR. Our legitimate interest is handling and responding to incoming enquiries.</p>
        <p>If you contact us with a view to entering into or performing a contract, processing is additionally or primarily based on Article 6(1)(b) GDPR.</p>
      </section>
      <section>
        <h2>7. Contact form</h2>
        <p>Our website provides a <Link prefetch={false} href="/en/contact">contact form</Link>.</p>
        <p>If you use it, we process in particular the following information you enter</p>
        <ul className="list-disc pl-6">
          <li>Name (optional)</li><li>Email address</li><li>Content of your message</li>
        </ul>
        <p>The processing takes place exclusively to transmit, handle and respond to your enquiry.</p>
        <p>The legal basis is Article 6(1)(f) GDPR. Our legitimate interest is providing visitors with a simple, reliable means of contacting us. If your enquiry concerns entering into or performing a contract, processing is additionally or primarily based on Article 6(1)(b) GDPR.</p>
        <p>Providing the data is neither a statutory nor a contractual requirement. However, without the information necessary to contact you, we cannot process an enquiry submitted through the form.</p>
      </section>
      <section>
        <h2>8. Transmission of contact enquiries through Resend</h2>
        <p>We use the email delivery service Resend for the technical transmission of messages from our contact form. The provider is</p>
        <p>Plus Five Five, Inc.<br />2261 Market Street #5039<br />San Francisco, CA 94114<br />USA</p>
        <p>When you submit the contact form, the data necessary for delivery is transmitted to Resend. This includes in particular your name, email address and message content.</p>
        <p>The processing is based on Article 6(1)(f) GDPR. Our legitimate interest is the reliable and secure technical transmission of contact enquiries. For pre-contractual or contractual enquiries, Article 6(1)(b) GDPR is an additional or primary legal basis.</p>
        <p>Under Resend&apos;s contractual terms, its Data Processing Addendum pursuant to Article 28 GDPR is incorporated into the service agreement. According to Resend, customer data is generally processed in the USA. Data transfers are safeguarded in particular by the European Commission&apos;s standard contractual clauses and Resend&apos;s participation in the EU-US Data Privacy Framework.</p>
        <p>According to Resend, email and log data on its Free, Pro and Scale plans is generally stored for 30 days. The provider states that backups are retained for a limited additional period.</p>
        <p>Further information is available in <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Resend&apos;s privacy policy</a> and <a href="https://resend.com/security/gdpr" target="_blank" rel="noopener noreferrer">GDPR information</a>.</p>
      </section>
      <section>
        <h2>9. Handling contact enquiries through Gmail</h2>
        <p>Incoming contact enquiries are forwarded to the standard Gmail mailbox we currently use at Google and stored there for handling.</p>
        <p>The provider of Google services in the European Economic Area is</p>
        <p>Google Ireland Limited<br />Gordon House<br />Barrow Street<br />Dublin 4<br />Ireland</p>
        <p>This processing may include in particular your name, email address, message content and any further information you voluntarily provide.</p>
        <p>The legal basis is Article 6(1)(f) GDPR. Our legitimate interest is the reliable handling and management of incoming communications. For pre-contractual or contractual enquiries, processing is additionally or primarily based on Article 6(1)(b) GDPR.</p>
        <p>Google operates servers worldwide, so processing of personal data outside the European Economic Area, particularly in the USA, cannot be ruled out. Google LLC participates in the EU-US Data Privacy Framework and states that it uses other appropriate safeguards, such as standard contractual clauses, where necessary.</p>
        <p>Further information is available in <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">Google&apos;s privacy policy</a> and <a href="https://policies.google.com/privacy/frameworks?hl=en" target="_blank" rel="noopener noreferrer">information on data transfer frameworks</a>.</p>
      </section>
      <section>
        <h2>10. Links to social networks and external websites</h2>
        <p>Our website contains ordinary links to external websites and social networks, in particular TikTok, Instagram, YouTube, Facebook and Snapchat.</p>
        <p>These are not embedded social media plugins. Simply visiting our website therefore does not establish a direct connection to the respective social networks through these links. Only when you click such a link do you leave our website, at which point the respective provider&apos;s privacy policy applies.</p>
      </section>
      <section>
        <h2>Server-side social media counters and abuse prevention</h2>
        <p>Follower and subscriber counts relate to our own profiles. Our server retrieves them from YouTube, Instagram, Facebook and TikTok through their APIs. For Snapchat, the public profile page is read on the server. Your browser only calls our own API routes for this purpose. Your IP address and browser data are not forwarded to the platforms. Access tokens remain on the server. The legal basis for presenting our profile statistics is Article 6(1)(f) GDPR.</p>
        <p>We use Upstash Redis (Upstash, Inc., USA) for caching and abuse prevention. Social media counts are normally cached for ten minutes. During an outage, values up to 24 hours old may be displayed. If no value is available, the counter remains hidden.</p>
        <p>To limit abusive contact and administration requests, our server generates an identifier from your IP address, protected with a secret key and changing for each time window. Upstash receives this pseudonymised identifier and a request counter. The original visitor IP address, email address and message content are not transmitted as database entries. Identifiers are deleted after ten minutes. A global request counter without a visitor identifier is deleted after one hour. OAuth security states for administrators are deleted after no more than ten minutes.</p>
        <p>The legal basis for abuse prevention is Article 6(1)(f) GDPR. Our legitimate interest is protecting the website and email delivery against abuse. Under Upstash&apos;s terms of service, its data processing terms form part of the contract and include standard contractual clauses for transfers to third countries. Processing outside the EEA cannot be ruled out. Further information is available in <a href="https://upstash.com/trust/privacy.pdf" target="_blank" rel="noopener noreferrer">Upstash&apos;s privacy notice</a> and <a href="https://upstash.com/trust/dpa.pdf" target="_blank" rel="noopener noreferrer">data processing terms</a>.</p>
      </section>
      <section>
        <h2>Cookies, local content and visitor counts</h2>
        <p>We use no visitor counter, audience analytics or marketing pixels. Fonts, images and logos are served from our own website. We do not store a visitor identifier in LocalStorage or SessionStorage.</p>
        <p>Only when an administrator explicitly initiates TikTok authorisation is the security cookie __Host-arbusa_oauth set, for no more than ten minutes. It serves to verify and associate that process, is strictly necessary for it under section 25(2), no. 2 TDDDG, and is deleted once the process is complete. It is not set during ordinary page visits.</p>
      </section>
      <section>
        <h2>11. Retention periods</h2>
        <p>Personal data is generally stored only for as long as required for the relevant processing purpose or by statutory retention obligations.</p>
        <p>Data from contact enquiries is deleted once the enquiry has been fully handled, provided no statutory retention obligations, legitimate interests in continued storage or other legal grounds prevent deletion.</p>
        <p>If an enquiry leads to a contractual relationship or contains correspondence subject to commercial or tax law retention requirements, a longer statutory retention period may apply.</p>
      </section>
      <section>
        <h2>12. SSL or TLS encryption</h2>
        <p>This website uses SSL or TLS encryption for security reasons and to protect the transmission of confidential content. You can identify an encrypted connection in particular by the website address beginning with “https://”.</p>
      </section>
      <section>
        <h2>13. Your rights</h2>
        <p>Where the respective legal requirements are met, you have in particular the following rights</p>
        <ul className="list-disc pl-6">
          <li>Access under Article 15 GDPR</li>
          <li>Rectification under Article 16 GDPR</li>
          <li>Erasure under Article 17 GDPR</li>
          <li>Restriction of processing under Article 18 GDPR</li>
          <li>Data portability under Article 20 GDPR</li>
          <li>Objection to processing under Article 21 GDPR</li>
          <li>Withdrawal of consent under Article 7(3) GDPR with effect for the future</li>
        </ul>
      </section>
      <section>
        <h2>14. Right to object</h2>
        <p>Where we process personal data on the basis of Article 6(1)(f) GDPR, you have the right under Article 21 GDPR to object at any time on grounds relating to your particular situation.</p>
        <p>To exercise your right to object, send a message to the email address above or use our contact form.</p>
      </section>
      <section>
        <h2>15. Right to lodge a complaint with a supervisory authority</h2>
        <p>Under Article 77 GDPR, you have the right to lodge a complaint with a data protection supervisory authority.</p>
        <p>The authority generally responsible for us is</p>
        <p>
          Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen<br />
          Kavalleriestraße 2–4<br />
          40213 Düsseldorf<br />
          Germany<br />
          Email: poststelle@ldi.nrw.de
        </p>
        <p>Website: <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer">www.ldi.nrw.de</a></p>
      </section>
      <section>
        <h2>16. Automated decision-making</h2>
        <p>Automated decision-making, including profiling within the meaning of Article 22 GDPR, does not take place in connection with this website.</p>
      </section>
      <section>
        <h2>17. Updates and changes to this privacy policy</h2>
        <p>We update this privacy policy when our data processing activities, the services used or legal requirements change.</p>
        <p>German source last updated on 9 October 2026. English translation dated 20 November 2026.</p>
      </section>
    </EnglishLegalPage>
  );
}
