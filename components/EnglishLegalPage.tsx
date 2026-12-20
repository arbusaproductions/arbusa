import Link from "next/link";
import type { ReactNode } from "react";

export default function EnglishLegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="content" lang="en" className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-3xl space-y-8 leading-7
        [&_section]:space-y-3 [&_h2]:text-lg [&_h2]:font-semibold
        [&_a]:underline [&_a:hover]:text-emerald-400">
        <Link prefetch={false} href="/en">Back to Home</Link>
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </div>
    </main>
  );
}
