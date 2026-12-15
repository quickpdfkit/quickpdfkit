import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Page not found | QuickPDFKit" },
  description: "That page is not on QuickPDFKit.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-orange-50 px-4 py-24 text-gray-800">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page not found</h1>
        <p className="leading-7 mb-6">
          This address is not a tool or a guide. The tools are listed on the tools page, and the written notes are under guides.
        </p>
        <p className="space-x-4">
          <Link href="/" className="font-medium text-orange-600 underline underline-offset-2">Home</Link>
          <Link href="/tools" className="font-medium text-orange-600 underline underline-offset-2">Tools</Link>
          <Link href="/blog" className="font-medium text-orange-600 underline underline-offset-2">Guides</Link>
        </p>
      </div>
    </main>
  );
}
