import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact | Arbusa Garage", "/en/contact",
  "Contact Arbusa Productions GbR, the team behind Arbusa Garage, using our contact form.");

export default function ContactPage() {
  return <ContactForm locale="en" />;
}
