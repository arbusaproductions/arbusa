import SiteDocument from "@/components/SiteDocument";
import { SITE_ORIGIN } from "@/lib/site";

export const metadata = { title: "Arbusa Productions", metadataBase: new URL(SITE_ORIGIN) };

export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="de">{children}</SiteDocument>;
}