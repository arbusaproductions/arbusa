import SiteDocument from "@/components/SiteDocument";
import { SITE_ORIGIN } from "@/lib/site";

export const metadata = { title: "Arbusa Garage", metadataBase: new URL(SITE_ORIGIN) };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
