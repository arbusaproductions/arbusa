import Link from "next/link";
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata("Datenschutz", '/datenschutz', "Informationen zur Verarbeitung personenbezogener Daten bei Arbusa Productions.");
export default function Datenschutz() {
  return (
    <main id="content" className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-3xl space-y-8">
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
              href="mailto:arbusa.productions@gmail.com"
              className="underline hover:text-emerald-400"
            >
              arbusa.productions@gmail.com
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

          <p className="mt-3">
            Soweit Cloudflare personenbezogene Daten in unserem Auftrag
            verarbeitet, erfolgt dies auf Grundlage eines
            Auftragsverarbeitungsvertrags gemäß Art. 28 DSGVO. Das Data
            Processing Addendum von Cloudflare ist Bestandteil der für die von
            uns genutzten Dienste geltenden Vertragsbedingungen.
          </p>

          <p className="mt-3">
            Eine Verarbeitung von Daten außerhalb der Europäischen Union bzw.
            des Europäischen Wirtschaftsraums, insbesondere in den USA, kann
            nicht ausgeschlossen werden. Cloudflare stützt entsprechende
            Datenübermittlungen unter anderem auf das EU-US Data Privacy
            Framework sowie, soweit erforderlich, auf Standardvertragsklauseln
            der Europäischen Kommission.
          </p>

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
          <h2 className="text-lg font-semibold mb-3">
            6. Kontaktaufnahme per E-Mail
          </h2>

          <p>
            Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir die von Ihnen
            übermittelten personenbezogenen Daten zur Bearbeitung und
            Beantwortung Ihrer Anfrage.
          </p>

          <p className="mt-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
            Interesse liegt in der Bearbeitung und Beantwortung eingehender
            Anfragen.
          </p>

          <p className="mt-3">
            Zielt Ihre Kontaktaufnahme auf den Abschluss oder die Durchführung
            eines Vertrags ab, erfolgt die Verarbeitung zusätzlich bzw.
            vorrangig auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. Kontaktformular</h2>

          <p>
            Auf unserer Website stellen wir unter{" "}
            <Link prefetch={false} href="/kontakt" className="underline hover:text-emerald-400">
              arbusaproductions.com/kontakt
            </Link>{" "}
            ein Kontaktformular zur Verfügung.
          </p>

          <p className="mt-3">
            Wenn Sie das Kontaktformular verwenden, verarbeiten wir insbesondere
            folgende von Ihnen eingegebene Daten:
          </p>

          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Name (freiwillig)</li>
            <li>E-Mail-Adresse</li>
            <li>Inhalt Ihrer Nachricht</li>
          </ul>

          <p className="mt-3">
            Die Verarbeitung erfolgt ausschließlich zum Zweck der Übermittlung,
            Bearbeitung und Beantwortung Ihrer Anfrage.
          </p>

          <p className="mt-3">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
            Interesse besteht darin, Besuchern eine einfache und zuverlässige
            Kontaktmöglichkeit anzubieten. Zielt Ihre Anfrage auf den Abschluss
            oder die Durchführung eines Vertrags ab, erfolgt die Verarbeitung
            zusätzlich bzw. vorrangig auf Grundlage von Art. 6 Abs. 1 lit. b
            DSGVO.
          </p>

          <p className="mt-3">
            Die Bereitstellung der Daten ist weder gesetzlich noch vertraglich
            vorgeschrieben. Ohne die für die Kontaktaufnahme erforderlichen
            Angaben können wir eine über das Formular übermittelte Anfrage
            jedoch nicht bearbeiten.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            8. Versand von Kontaktanfragen über Resend
          </h2>

          <p>
            Für die technische Übermittlung von Nachrichten aus unserem
            Kontaktformular verwenden wir den E-Mail-Versanddienst Resend.
            Anbieter ist:
          </p>

          <p className="mt-3">
            Plus Five Five, Inc.
            <br />
            2261 Market Street #5039
            <br />
            San Francisco, CA 94114
            <br />
            USA
          </p>

          <p className="mt-3">
            Beim Absenden des Kontaktformulars werden die zur Übermittlung
            erforderlichen Daten an Resend übermittelt. Hierzu gehören
            insbesondere Name, E-Mail-Adresse und Inhalt Ihrer Nachricht.
          </p>

          <p className="mt-3">
            Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
            DSGVO. Unser berechtigtes Interesse liegt in der zuverlässigen und
            sicheren technischen Übermittlung von Kontaktanfragen. Bei
            vorvertraglichen oder vertraglichen Anfragen ist zusätzlich bzw.
            vorrangig Art. 6 Abs. 1 lit. b DSGVO Rechtsgrundlage.
          </p>

          <p className="mt-3">
            Resends Data Processing Addendum gemäß Art. 28 DSGVO ist nach den Vertragsbedingungen in den Nutzungsvertrag einbezogen. Resend verarbeitet Kundendaten nach eigenen Angaben
            grundsätzlich in den USA. Datenübermittlungen werden insbesondere
            durch Standardvertragsklauseln der Europäischen Kommission sowie die
            Teilnahme von Resend am EU-US Data Privacy Framework abgesichert.
          </p>

          <p className="mt-3">
            Nach Angaben von Resend werden E-Mail- und Logdaten bei den Tarifen
            Free, Pro und Scale grundsätzlich für 30 Tage gespeichert. Backups
            werden nach Angaben des Anbieters für einen begrenzten zusätzlichen
            Zeitraum vorgehalten.
          </p>

          <p className="mt-3">
            Weitere Informationen finden Sie unter{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              resend.com/legal/privacy-policy
            </a>{" "}
            sowie unter{" "}
            <a
              href="https://resend.com/security/gdpr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              resend.com/security/gdpr
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">
            9. Bearbeitung von Kontaktanfragen über Gmail
          </h2>

          <p>
            Eingehende Kontaktanfragen werden an unser derzeit genutztes normales Gmail-Postfach bei Google übermittelt und dort zur Bearbeitung
            gespeichert.
          </p>

          <p className="mt-3">
            Anbieter der Google-Dienste im Europäischen Wirtschaftsraum ist:
          </p>

          <p className="mt-3">
            Google Ireland Limited
            <br />
            Gordon House
            <br />
            Barrow Street
            <br />
            Dublin 4
            <br />
            Irland
          </p>

          <p className="mt-3">
            Dabei können insbesondere Name, E-Mail-Adresse, Nachrichteninhalt
            sowie weitere von Ihnen freiwillig übermittelte Informationen
            verarbeitet werden.
          </p>

          <p className="mt-3">
            Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
            DSGVO. Unser berechtigtes Interesse besteht in der zuverlässigen
            Bearbeitung und Verwaltung eingehender Kommunikation. Bei
            vorvertraglichen oder vertraglichen Anfragen erfolgt die
            Verarbeitung zusätzlich bzw. vorrangig auf Grundlage von Art. 6 Abs.
            1 lit. b DSGVO.
          </p>

          <p className="mt-3">
            Google betreibt Server weltweit, sodass eine Verarbeitung
            personenbezogener Daten außerhalb des Europäischen Wirtschaftsraums,
            insbesondere in den USA, nicht ausgeschlossen werden kann. Google
            LLC nimmt am EU-US Data Privacy Framework teil und verwendet nach
            eigenen Angaben, soweit erforderlich, weitere geeignete Garantien
            wie Standardvertragsklauseln.
          </p>

          <p className="mt-3">
            Weitere Informationen finden Sie unter{" "}
            <a
              href="https://policies.google.com/privacy?hl=de"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              policies.google.com/privacy
            </a>{" "}
            und{" "}
            <a
              href="https://policies.google.com/privacy/frameworks?hl=de"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-400"
            >
              policies.google.com/privacy/frameworks
            </a>
            .
          </p>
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
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">Serverseitige Social-Media-Zähler und Missbrauchsschutz</h2>
          <p className="mb-3">Die Follower- und Abonnentenzahlen betreffen unsere eigenen Profile. Unser Server ruft sie bei YouTube, Instagram, Facebook und TikTok über deren Schnittstellen ab. Bei Snapchat wird die öffentlich zugängliche Profilseite serverseitig ausgelesen. Ihr Browser ruft dafür nur unsere eigenen API-Routen auf. Ihre IP-Adresse und Browserdaten werden dabei nicht an die Plattformen weitergeleitet. Zugangstokens verbleiben auf dem Server. Rechtsgrundlage für die Präsentation unserer Profilstatistiken ist Art. 6 Abs. 1 lit. f DSGVO.</p>
          <p className="mb-3">Zur Zwischenspeicherung und Missbrauchsabwehr verwenden wir Upstash Redis (Upstash, Inc., USA). Social-Media-Zahlen werden üblicherweise zehn Minuten zwischengespeichert. Bei einem Ausfall können bis zu 24 Stunden alte Werte angezeigt werden. Ist kein Wert verfügbar, bleibt der Zähler ausgeblendet.</p>
          <p className="mb-3">Für die Begrenzung missbräuchlicher Kontakt- und Administrationsanfragen erzeugt unser Server aus Ihrer IP-Adresse eine mit einem geheimen Schlüssel geschützte Kennung, die je Zeitfenster wechselt. Upstash erhält diese pseudonymisierte Kennung und einen Anfragenzähler. Die ursprüngliche Besucher-IP, E-Mail-Adresse und Nachrichteninhalte werden nicht als Datenbankeinträge übermittelt. Die Kennungen werden nach zehn Minuten gelöscht. Ein globaler Anfragenzähler ohne Besucherkennung wird nach einer Stunde gelöscht. OAuth-Sicherheitszustände für Administratoren werden nach spätestens zehn Minuten gelöscht.</p>
          <p className="mb-3">Rechtsgrundlage für die Missbrauchsabwehr ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist der Schutz der Website und des E-Mail-Versands vor Missbrauch. Upstashs Auftragsverarbeitungsbedingungen sind nach seinen Nutzungsbedingungen Bestandteil des Vertrags und enthalten Standardvertragsklauseln für Drittlandübermittlungen. Eine Verarbeitung außerhalb des EWR kann nicht ausgeschlossen werden. Weitere Informationen: <a href="https://upstash.com/trust/privacy.pdf" target="_blank" rel="noopener noreferrer" className="underline">Datenschutzhinweise von Upstash</a> und <a href="https://upstash.com/trust/dpa.pdf" target="_blank" rel="noopener noreferrer" className="underline">Auftragsverarbeitungsbedingungen</a>.</p>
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

          <p className="mt-3">
            Soweit eine Anfrage zu einem Vertragsverhältnis führt oder
            geschäfts- bzw. steuerrechtlich aufbewahrungspflichtige
            Korrespondenz enthält, kann eine längere gesetzliche
            Aufbewahrungsfrist gelten.
          </p>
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

          <p className="mt-3">Stand: 9. Oktober 2026</p>
        </section>
      </div>
    </main>
  );
}
