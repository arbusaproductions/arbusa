import Link from "next/link";
export default function NotFound() {
  return <main id="content" className="mx-auto max-w-2xl px-6 py-16"><h1 className="text-3xl font-bold">Seite nicht gefunden</h1><p className="my-6">Die gesuchte Seite existiert nicht oder wurde verschoben.</p><Link className="underline" href="/">Zur Startseite</Link></main>;
}
