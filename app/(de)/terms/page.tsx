import TermsContent from "@/components/TermsContent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms of Service", "/terms", "Website terms and information about Arbusa Productions and social integrations.");

export default function TermsPage() {
  return <TermsContent />;
}