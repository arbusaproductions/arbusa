import Link from "next/link";
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata("Datenschutz", '/datenschutz', "Informationen zur Verarbeitung personenbezogener Daten bei Arbusa Productions.");
export default function Datenschutz() {
  return (
    <main id="content" className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-3xl space-y-8 [&_a]:underline [&_a:hover]:text-emerald-400">
        <h1 className="text-2xl font-bold">Datenschutzerklärung</h1>

        <section>
          <h2 className="text-lg font-semibold mb-3">1. Verantwortlicher</h2>

          <p>
            Verantwortlich für die Verarbeitung personenbezogener Daten auf
            dieser Website ist:
          </p>

          <p className="mt-3">
            Arbusa Productions GbR
            <br />
            c/o Impressumservice Dein-Impressum, Stettiner Str. 41
            <br />
            35410 Hungen
            <br />
            Deutschland
          </p>

          <p className="mt-3">
            Vertreten durch:
            <br />
            Richard Petrauskas und Thomas Petrauskas
          </p>

          <p className="mt-3">
            E-Mail:{" "}
            <a
              href="mailto:richard@arbusaproductions.com"
              className="underline hover:text-emerald-400"
            >
              richard@arbusaproductions.com
            </a>
          </p>

          <p className="mt-3">
            Weitere Angaben finden Sie in unserem{" "}
            <Link prefetch={false} href="/impressum" className="underline hover:text-emerald-400">
              Impressum
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            2. Allgemeine Hinweise zur Datenverarbeitung
          </h2>

          <p>
            Personenbezogene Daten sind Informationen, die sich auf eine
            identifizierte oder identifizierbare natürliche Person beziehen. Wir
            verarbeiten personenbezogene Daten nur, soweit dies zur
            Bereitstellung und Absicherung dieser Website, zur Kommunikation mit
            Ihnen, zur Bearbeitung Ihrer Anfragen oder zur Erfüllung
            gesetzlicher Verpflichtungen erforderlich ist.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            3. Hosting, Bereitstellung und Absicherung durch Cloudflare
          </h2>

          <p>
            Diese Website wird über Dienste von Cloudflare bereitgestellt und
            abgesichert. Anbieter ist:
          </p>

          <p className="mt-3">
            Cloudflare, Inc.
            <br />
            101 Townsend St
            <br />
            San Francisco, CA 94107
            <br />
            USA
          </p>

          <p className="mt-3">
            Wir nutzen insbesondere Cloudflare DNS, das Cloudflare-Netzwerk
            sowie Cloudflare Workers zur technischen Bereitstellung und
            Absicherung unserer Website.
          </p>

          <p className="mt-3">
            Beim Aufruf unserer Website verarbeitet Cloudflare technisch
            erforderliche Daten. Dazu können insbesondere IP-Adresse, Datum und
            Uhrzeit des Zugriffs, aufgerufene URL, HTTP-Methode, Browser- und
            Geräteinformationen, Informationen zum Betriebssystem, HTTP-Header,
            Statuscodes sowie technische Informationen über die Verbindung und
            den Datenverkehr gehören.
          </p>

          <p className="mt-3">
            Die Verarbeitung erfolgt insbesondere zur Auslieferung der Website,
            zur Gewährleistung der Stabilität und Sicherheit, zur Abwehr
            missbräuchlicher Zugriffe und Angriffe sowie zur Fehleranalyse.
          </p>

          <p className="mt-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
            Interesse liegt in der sicheren, stabilen, leistungsfähigen und
            zuverlässigen Bereitstellung unserer Website sowie im Schutz unserer
            IT-Systeme vor Missbrauch und Angriffen.
          </p>

          <p className="mt-3">Cloudflare kann Daten außerhalb des EWR, insbesondere in den USA, verarbeiten. Die <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Auftragsverarbeitungsbedingungen</a> beschreiben die Verarbeitung im Auftrag sowie das EU-US Data Privacy Framework und Standardvertragsklauseln für Datenübermittlungen (siehe Abschnitt 9).</p>
          <p className="mt-3">
            Weitere Informationen finden Sie unter{" "}
            <a
              href="https://www.cloudflare.com/de-de/privacypolicy/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              www.cloudflare.com/de-de/privacypolicy/
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            4. Server- und Worker-Protokolle
          </h2>

          <p>
            Im Rahmen des Betriebs unserer Website können durch Cloudflare
            technische Protokoll- und Diagnosedaten verarbeitet werden. Diese
            dienen insbesondere der Fehlerdiagnose, der Überwachung der
            Funktionsfähigkeit und der Sicherheit unserer Website.
          </p>

          <p className="mt-3">
            Zu diesen Daten können insbesondere Informationen über den
            aufgerufenen Dienst, Zeitpunkt und Ergebnis eines Aufrufs,
            technische Anfragedaten sowie Fehler- und Statusinformationen
            gehören.
          </p>

          <p className="mt-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
            Interesse besteht in der Fehleranalyse sowie der sicheren und
            zuverlässigen Bereitstellung unserer Website.
          </p>

          <p className="mt-3">
            Die ausführliche Protokollierung einzelner Aufrufe im Worker ist deaktiviert. Cloudflare kann weiterhin technische Daten für Betrieb und Sicherheit seiner Infrastruktur verarbeiten. Wir protokollieren weder Nachrichteninhalte noch Zugangstokens in unserer Anwendung.
          </p>
          <p className="mt-3">Cloudflare setzt derzeit außerdem HTTP-Header für Network Error Logging (NEL). Unterstützende Browser können technische Berichte über Verbindungsfehler unmittelbar an Cloudflare senden. Diese können insbesondere betroffene URL, Referrer, Zeitpunkt, Verbindungsart und Fehlerstatus enthalten. Nach Angaben von Cloudflare wird die beim Berichtseingang verarbeitete IP-Adresse nur vorübergehend verarbeitet und nicht in der NEL-Pipeline protokolliert. Zweck ist die Diagnose von Netzwerkstörungen; die Verarbeitung dient unserem berechtigten Interesse an einer erreichbaren Website (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen finden Sie in der <a href="https://developers.cloudflare.com/network-error-logging/" target="_blank" rel="noopener noreferrer" className="underline">NEL-Dokumentation von Cloudflare</a>.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            5. Technisch erforderliche Cookies von Cloudflare
          </h2>

          <p>
            Cloudflare kann im Rahmen bestimmter Sicherheitsfunktionen technisch
            erforderliche Cookies setzen, beispielsweise wenn ein Zugriff auf
            unsere Website durch Sicherheits- oder Bot-Schutzmechanismen
            überprüft wird.
          </p>

          <p className="mt-3">
            Solche Cookies dienen ausschließlich der Sicherheit,
            Missbrauchsabwehr, Verkehrssteuerung oder der Speicherung eines
            erfolgreich absolvierten Sicherheitschecks.
          </p>

          <p className="mt-3">
            Soweit der Zugriff auf oder die Speicherung von Informationen auf
            Ihrem Endgerät hierfür unbedingt erforderlich ist, erfolgt dies
            gemäß § 25 Abs. 2 Nr. 2 TDDDG. Die damit verbundene Verarbeitung
            personenbezogener Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit.
            f DSGVO. Unser berechtigtes Interesse liegt in der Sicherheit und
            Funktionsfähigkeit unserer Website.
          </p>

          <p className="mt-3">
            Wir verwenden derzeit keine optionalen Analyse-, Werbe- oder
            Marketing-Cookies auf dieser Website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">6. Kontakt per E-Mail</h2>
          <p className="mt-3">Direkte E-Mails an <a href="mailto:business@arbusaproductions.com">business@arbusaproductions.com</a> und <a href="mailto:richard@arbusaproductions.com">richard@arbusaproductions.com</a> gehen in unseren geschäftlichen Postfächern bei Google Workspace ein. Wir verarbeiten Ihre Kontaktdaten, Ihre Nachricht und gegebenenfalls Anhänge, um Ihre Anfrage zu bearbeiten und zu beantworten.</p>
          <p className="mt-3">Für die Kommunikation per E-Mail und Kontaktformular einschließlich der technischen Übermittlung nach Abschnitt 8 und der Bearbeitung nach Abschnitt 9 gilt Art. 6 Abs. 1 lit. b DSGVO, soweit sie für einen Vertrag mit Ihnen oder für vorvertragliche Maßnahmen auf Ihre Anfrage erforderlich ist. Bei sonstigen Anfragen ist unser berechtigtes Interesse an einer sicheren, zuverlässigen Kommunikation die Grundlage nach Art. 6 Abs. 1 lit. f DSGVO. Soweit wir gesetzliche Pflichten erfüllen, etwa bei der Bearbeitung von Betroffenenanfragen, gilt Art. 6 Abs. 1 lit. c DSGVO.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. Kontaktformular</h2>
          <p className="mt-3">Unser <Link prefetch={false} href="/kontakt">Kontaktformular</Link> benötigt Ihre E-Mail-Adresse und Ihre Nachricht. Ihren Namen können Sie freiwillig angeben. Sie sind weder gesetzlich noch vertraglich zur Angabe verpflichtet. Ohne die Pflichtfelder ist der Versand über das Formular nicht möglich.</p>
          <p className="mt-3">Der Cloudflare Worker prüft die Eingaben, begrenzt missbräuchliche Anfragen und übergibt die Nachricht an Resend. Unsere Anwendung speichert die Nachricht nicht in einer eigenen Datenbank. Einzelheiten zur Missbrauchsabwehr finden Sie unter Abschnitt 10.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">8. Versand über Resend</h2>
          <p className="mt-3">Für Nachrichten aus beiden Kontaktformularen nutzen wir Resend (Plus Five Five, Inc., USA). Resend übermittelt die Nachricht mit Ihrem optionalen Namen und Ihrer E-Mail-Adresse an <a href="mailto:business@arbusaproductions.com">business@arbusaproductions.com</a>. Ihre Adresse dient als Antwortadresse. Resend verarbeitet dazu auch Versandzeitpunkt, Empfänger und Zustellstatus. Direkt an uns gesendete E-Mails durchlaufen diesen Formularversand nicht.</p>
          <p className="mt-3">Nach <a href="https://resend.com/security/gdpr">Angaben von Resend</a> werden Kundendaten in den USA gespeichert. Resend nennt für die Tarife Free, Pro und Scale 30 Tage für versendete E-Mails und Protokolle sowie sieben Tage für Sicherungskopien. Bei Enterprise können abweichende Fristen gelten. Die Fristen im Postfach sind davon unabhängig.</p>
          <p className="mt-3">Resend beschreibt in seinen <a href="https://resend.com/legal/dpa">Auftragsverarbeitungsbedingungen</a> die EU-Standardvertragsklauseln und verweist zusätzlich auf das EU-US Data Privacy Framework.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">9. Bearbeitung mit Google Workspace (Gmail)</h2>
          <p className="mt-3">Wir verwenden Gmail als Bestandteil von Google Workspace, um E-Mails und Formularnachrichten zu empfangen, zu verwalten, zu speichern und zu beantworten. Dazu gehören Absender- und Empfängeradressen, Namen, Betreff, Inhalt, Anhänge und technische Zustelldaten. Für die Aufbewahrung gilt Abschnitt 11.</p>
          <p className="mt-3">Für direkte Workspace-Verträge mit Rechnungsadresse in Deutschland nennt Google grundsätzlich Google Cloud EMEA Limited, Dublin, Irland. Maßgeblich sind die <a href="https://cloud.google.com/terms/google-entity">Anbieterzuordnung</a> und der jeweilige Vertrag. Google beschreibt seine Rolle als Auftragsverarbeiter im <a href="https://cloud.google.com/terms/data-processing-addendum">Cloud Data Processing Addendum</a>. Google und Unterauftragsverarbeiter können Daten auch außerhalb des EWR, insbesondere in den USA, verarbeiten.</p>
          <p className="mt-3">Für die hier genannten Dienstleister gilt bei einer Verarbeitung in unserem Auftrag Art. 28 DSGVO. Für Übermittlungen außerhalb des EWR kommen Angemessenheitsbeschlüsse nach Art. 45 DSGVO (bei US-Empfängern insbesondere eine gültige, einschlägige Zertifizierung nach dem EU-US Data Privacy Framework) oder geeignete Garantien nach Art. 46 DSGVO wie EU-Standardvertragsklauseln mit gegebenenfalls ergänzenden Maßnahmen in Betracht. Auskunft und Kopien der einschlägigen Garantien können Sie über den Kontakt in Abschnitt 1 anfordern.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            10. Links zu sozialen Netzwerken und externen Websites
          </h2>

          <p>
            Auf unserer Website befinden sich einfache Links zu externen
            Websites und sozialen Netzwerken, insbesondere TikTok, Instagram, YouTube, Facebook und Snapchat.
          </p>

          <p className="mt-3">
            Es handelt sich dabei nicht um eingebettete Social-Media-Plugins.
            Beim bloßen Aufruf unserer Website wird aufgrund dieser Links daher
            keine direkte Verbindung zu den jeweiligen sozialen Netzwerken
            hergestellt. Erst wenn Sie einen solchen Link anklicken, verlassen
            Sie unsere Website und es gelten die Datenschutzbestimmungen des
            jeweiligen Anbieters.
          </p>
          <p className="mt-3">Wenn Sie einem Werbe- oder Affiliate-Link folgen, erhält der verlinkte Dienst Ihre Anfrage einschließlich IP-Adresse und gegebenenfalls einer Partnerkennung in der URL. Der Anbieter kann damit Käufe zuordnen und Provisionen abrechnen. Wir zeigen diese Links zur Finanzierung unserer Inhalte an (Art. 6 Abs. 1 lit. f DSGVO).</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">Serverseitige Social-Media-Zähler und Missbrauchsschutz</h2>
          <p className="mb-3">Die Follower- und Abonnentenzahlen betreffen unsere eigenen Profile. Unser Server ruft sie bei YouTube, Instagram, Facebook und TikTok über deren Schnittstellen ab. Bei Snapchat wird die öffentlich zugängliche Profilseite serverseitig ausgelesen. Ihr Browser ruft dafür nur unsere eigenen API-Routen auf. Ihre IP-Adresse und Browserdaten werden dabei nicht an die Plattformen weitergeleitet. Zugangstokens verbleiben auf dem Server. Rechtsgrundlage für die Präsentation unserer Profilstatistiken ist Art. 6 Abs. 1 lit. f DSGVO.</p>
          <p className="mb-3">Zur Zwischenspeicherung und Missbrauchsabwehr verwenden wir Upstash Redis (Upstash, Inc., USA). Social-Media-Zahlen werden üblicherweise zehn Minuten zwischengespeichert. Bei einem Ausfall können bis zu 24 Stunden alte Werte angezeigt werden. Ist kein Wert verfügbar, bleibt der Zähler ausgeblendet.</p>
          <p className="mb-3">Für die Begrenzung missbräuchlicher Kontakt- und Administrationsanfragen erzeugt unser Server aus Ihrer IP-Adresse eine mit einem geheimen Schlüssel geschützte Kennung, die je Zeitfenster wechselt. Upstash erhält diese pseudonymisierte Kennung und einen Anfragenzähler. Die ursprüngliche Besucher-IP, E-Mail-Adresse und Nachrichteninhalte werden nicht als Datenbankeinträge übermittelt. Die Kennungen werden nach zehn Minuten gelöscht. Ein globaler Anfragenzähler ohne Besucherkennung wird nach einer Stunde gelöscht. OAuth-Sicherheitszustände für Administratoren werden nach spätestens zehn Minuten gelöscht.</p>
          <p className="mb-3">Rechtsgrundlage für die Missbrauchsabwehr ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist der Schutz der Website und des E-Mail-Versands vor Missbrauch. Upstashs Auftragsverarbeitungsbedingungen enthalten Standardvertragsklauseln für Drittlandübermittlungen. Eine Verarbeitung außerhalb des EWR kann nicht ausgeschlossen werden. Weitere Informationen: <a href="https://upstash.com/trust/privacy.pdf" target="_blank" rel="noopener noreferrer" className="underline">Datenschutzhinweise von Upstash</a> und <a href="https://upstash.com/trust/dpa.pdf" target="_blank" rel="noopener noreferrer" className="underline">Auftragsverarbeitungsbedingungen</a>.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">Cookies, lokale Inhalte und Besucherzählung</h2>
          <p className="mb-3">Wir verwenden keinen Besucherzähler, keine Reichweitenanalyse und keine Marketing-Pixel. Schriftarten, Bilder und Logos werden von unserer eigenen Website ausgeliefert. Wir speichern keine Besucherkennung im LocalStorage oder SessionStorage.</p>
          <p>Nur bei einer von einem Administrator ausdrücklich gestarteten TikTok-Autorisierung wird das Sicherheitscookie __Host-arbusa_oauth für höchstens zehn Minuten gesetzt. Es dient der Prüfung und Zuordnung dieses Vorgangs, ist für ihn unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG) und wird nach dessen Abschluss gelöscht. Es wird nicht bei normalen Seitenaufrufen gesetzt.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">11. Speicherdauer</h2>

          <p>
            Personenbezogene Daten werden grundsätzlich nur so lange
            gespeichert, wie dies für den jeweiligen Verarbeitungszweck
            erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.
          </p>

          <p className="mt-3">
            Daten aus Kontaktanfragen werden gelöscht, wenn die Anfrage
            abschließend bearbeitet wurde und keine gesetzlichen
            Aufbewahrungspflichten, berechtigten Interessen an einer weiteren
            Speicherung oder sonstigen rechtlichen Gründe entgegenstehen.
          </p>

          <p className="mt-3">Bei gesetzlichen Aufbewahrungspflichten gilt Art. 6 Abs. 1 lit. c DSGVO. Nach <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html">§ 147 AO</a> bzw. <a href="https://www.gesetze-im-internet.de/hgb/__257.html">§ 257 HGB</a> sind aufbewahrungspflichtige Geschäftsbriefe regelmäßig sechs Jahre, Buchungsbelege acht Jahre aufzubewahren, gerechnet ab Ende des Kalenderjahrs des Empfangs, Versands bzw. der Entstehung. Das betrifft nicht jede Anfrage.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            12. SSL- bzw. TLS-Verschlüsselung
          </h2>

          <p>
            Diese Website nutzt aus Sicherheitsgründen und zum Schutz der
            Übertragung vertraulicher Inhalte eine SSL- bzw.
            TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
            insbesondere daran, dass die Adresse der Website mit „https://“
            beginnt.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">13. Ihre Rechte</h2>

          <p>
            Soweit die jeweiligen gesetzlichen Voraussetzungen erfüllt sind,
            stehen Ihnen insbesondere folgende Rechte zu:
          </p>

          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Auskunft gemäß Art. 15 DSGVO</li>
            <li>Berichtigung gemäß Art. 16 DSGVO</li>
            <li>Löschung gemäß Art. 17 DSGVO</li>
            <li>Einschränkung der Verarbeitung gemäß Art. 18 DSGVO</li>
            <li>Datenübertragbarkeit gemäß Art. 20 DSGVO</li>
            <li>Widerspruch gegen eine Verarbeitung gemäß Art. 21 DSGVO</li>
            <li>
              Widerruf einer erteilten Einwilligung gemäß Art. 7 Abs. 3 DSGVO
              mit Wirkung für die Zukunft
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">14. Widerspruchsrecht</h2>

          <p>
            Soweit wir personenbezogene Daten auf Grundlage von Art. 6 Abs. 1
            lit. f DSGVO verarbeiten, haben Sie gemäß Art. 21 DSGVO das Recht,
            aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
            jederzeit Widerspruch gegen die Verarbeitung einzulegen.
          </p>

          <p className="mt-3">
            Zur Ausübung Ihres Widerspruchsrechts genügt eine Nachricht an die
            oben genannte E-Mail-Adresse oder über unser Kontaktformular.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            15. Beschwerderecht bei einer Aufsichtsbehörde
          </h2>

          <p>
            Sie haben gemäß Art. 77 DSGVO das Recht, sich bei einer
            Datenschutzaufsichtsbehörde zu beschweren.
          </p>

          <p className="mt-3">Für uns zuständig ist grundsätzlich:</p>

          <p className="mt-3">
            Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen
            <br />
            Kavalleriestraße 2–4
            <br />
            40213 Düsseldorf
            <br />
            Deutschland
            <br />
            E-Mail: poststelle@ldi.nrw.de
          </p>

          <p className="mt-3">
            Website:{" "}
            <a
              href="https://www.ldi.nrw.de"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              www.ldi.nrw.de
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            16. Automatisierte Entscheidungsfindung
          </h2>

          <p>
            Eine automatisierte Entscheidungsfindung einschließlich Profiling im
            Sinne von Art. 22 DSGVO findet im Rahmen dieser Website nicht statt.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            17. Aktualität und Änderung dieser Datenschutzerklärung
          </h2>

          <p>
            Wir passen diese Datenschutzerklärung an, wenn sich unsere
            Datenverarbeitungen, die eingesetzten Dienste oder die rechtlichen
            Anforderungen ändern.
          </p>

          <p className="mt-3">Stand 20. Dezember 2026</p>
        </section>
      </div>
    </main>
  );
}
