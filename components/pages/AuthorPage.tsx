import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export default function AuthorPage() {
  return (
    <section className="py-32 px-4 bg-gradient-to-br from-orange-50 via-white to-gray-50">
      <article className="max-w-3xl mx-auto space-y-8">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/about" className="hover:text-orange-600">About</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-gray-700">Haitham Maj</span>
        </nav>
        <header className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">Haitham Maj</h1>
          <p className="text-lg text-gray-700 leading-8">
            Haitham Maj is an independent developer in Melbourne, Australia. He builds the PDF tools on QuickPDFKit and tests them before a guide cites a number.
          </p>
        </header>
        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">What that means here</h2>
          <p className="text-gray-700 leading-7">
            The tools are web pages. They use libraries that run in the browser, mainly pdf-lib and PDF.js, plus Mammoth when a Word file is involved. There is no QuickPDFKit desktop app and no accounts. Haitham reads mail sent to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-orange-600 underline underline-offset-2">{CONTACT_EMAIL}</a>.
          </p>
          <p className="text-gray-700 leading-7">
            The guides are his notes on those tools: what a button changes in the file, and what it does not change. When a guide quotes a file size or an error string, the figure comes from a sample file he generated and opened with those libraries. The{" "}
            <Link href="/how-we-test" className="font-medium text-orange-600 underline underline-offset-2">how we test</Link>{" "}
            page describes that method, including the checks he does not run.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">What this page is not</h2>
          <p className="text-gray-700 leading-7">
            This is not a résumé. It does not list employers, degrees, or years of experience, and it does not claim a certification in PDF, accessibility, or archives. Melbourne is where he works. It is not a registered office you can visit.
          </p>
          <p className="text-gray-700 leading-7">
            There is no social account for the site. If you need a person, use the email address above. Do not attach a private PDF. Say which tool you used and what the page did.
          </p>
        </div>
        <p className="text-gray-700 leading-7">
          <Link href="/blog" className="font-medium text-orange-600 underline underline-offset-2">Read the guides</Link>
          {" · "}
          <Link href="/about" className="font-medium text-orange-600 underline underline-offset-2">About the site</Link>
          {" · "}
          <Link href="/tools" className="font-medium text-orange-600 underline underline-offset-2">The eighteen tools</Link>
        </p>
      </article>
    </section>
  );
}
