import type { Partner } from "./partner";

export const productionPartners: Partner[] = [
  {
    kind: "affiliate",
    id: "flashforge",
    title: "Flashforge Creator 5 Pro",
    description: "Für unseren Motorschlitten haben wir mit dem Flashforge Creator 5 Pro einen mehrfarbigen Getränkehalter im Wassermelonen-Design gedruckt. Mit unserem Rabattcode sparst du beim Kauf des Druckers 10 US-Dollar.",
    href: "https://flashforge.sjv.io/NGWOOV",
    buttonLabel: "10 US-Dollar Rabatt sichern",
    discountCode: "C5CREATOR10",
    disclosure: "Wenn du über unseren Affiliate-Link kaufst, können wir eine Provision erhalten.",
  },
  {
    kind: "affiliate",
    id: "yozmasport",
    title: "YozmaSport – Electric Dirt Bikes",
    description: "Entdecke die elektrischen Dirtbikes von YozmaSport! Wir testen das Yozma IN10 Electric Dirt Bike auch in unseren eigenen Projekten. Mit unserem Rabattcode ARBUSA kannst du bei deiner Bestellung sparen.",
    href: "https://eu.yozmasport.com/?ref=ARBUSA",
    buttonLabel: "YozmaSport entdecken",
    discountCode: "ARBUSA",
    disclosure: "Wenn du über unseren Link etwas kaufst, erhalten wir möglicherweise eine Provision. Für dich entstehen dadurch keine zusätzlichen Kosten.",
  },
  {
    id: "moviba",
    kind: "sponsor",
    title: "MOVIBA × ARBUSA",
    logo: "/icons/moviba.svg",
    description: "Spare beim Kauf eines Elektrobikes bei MOVIBA mit dem Rabattcode ARBUSA. Wenn du unseren Code nutzt, erhalten wir eine Provision.",
    offers: ["200 € – Altis", "100 € – 79 Bike", "50 € – Sur-Ron · Talaria · E Ride · Rerode"],
    href: "https://moviba.shop/",
    buttonLabel: "ZUM MOVIBA-SHOP",
    discountCode: "ARBUSA",
    disclosure: "Die Rabatte gelten für alle Modelle der genannten Marken und sind unbefristet. Der Kauf erfolgt direkt bei MOVIBA.",
  },
];
