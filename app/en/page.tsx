import Image from "next/image";
import BrandHeader from "@/components/BrandHeader";
import { GARAGE, GARAGE_SOCIAL_LINKS } from "@/lib/garage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Arbusa Garage", "/en",
  "Crazy builds. Creative engineering. Pure action. Follow Arbusa Garage for DIY projects, custom vehicles and engineering experiments.",
);

export default function GaragePage() {
  return (
    <main id="content" lang="en" className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl text-center space-y-8">
        <BrandHeader title={GARAGE.title} bio={GARAGE.bio} avatar={GARAGE.avatar} avatarAlt="Arbusa Garage – YEAH MAN logo" unoptimizedAvatar />
        <nav aria-label="Arbusa Garage social media profiles" className="grid gap-3">
          {GARAGE_SOCIAL_LINKS.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-base font-medium ring-1 ring-white/10 hover:bg-white/15 hover:ring-emerald-500/40 transition">
              <Image src={link.icon} alt="" width={20} height={20} />
              <span>{link.label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
