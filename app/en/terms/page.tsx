import TermsContent from "@/components/TermsContent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms of Service | Arbusa Garage", "/en/terms",
  "Website terms and information about Arbusa Productions and its social integrations.");

export default function TermsPage() {
  return <TermsContent privacyHref="/en/privacy" imprintHref="/en/imprint" imprintLabel="Imprint" />;
}
