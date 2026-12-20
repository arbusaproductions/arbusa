import Link from "next/link";
export default function EnglishNotFound() {
  return (
    <main id="content" className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="my-6">This page does not exist or has moved.</p>
      <Link prefetch={false} className="underline" href="/en">Back to Home</Link>
    </main>
  );
}
