"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="min-h-screen bg-orange-50 px-4 py-24 text-gray-800">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">This page hit an error</h1>
        <p className="leading-7 mb-6">
          The page did not finish loading. Your file, if you had picked one, was not sent to QuickPDFKit. Try the page again, or go back to the tool list.
        </p>
        <p className="space-x-4">
          <button type="button" onClick={() => reset()} className="font-medium text-orange-600 underline underline-offset-2">
            Try again
          </button>
          <Link href="/" className="font-medium text-orange-600 underline underline-offset-2">Home</Link>
          <Link href="/tools" className="font-medium text-orange-600 underline underline-offset-2">Tools</Link>
        </p>
      </div>
    </main>
  );
}
