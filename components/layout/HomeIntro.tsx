import Link from "next/link";

export default function HomeIntro() {
  return (
    <section className="bg-white px-4 py-16">
      <div className="max-w-3xl mx-auto space-y-5 text-gray-700 text-base leading-7">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          A small PDF toolkit for ordinary files
        </h2>
        <p>
          QuickPDFKit is an independent site, built and tested by{" "}
          <Link href="/about/haitham-maj" className="font-medium text-orange-600 underline underline-offset-2">
            Haitham Maj
          </Link>{" "}
          in Melbourne. It is for the person who has a PDF already and needs one job done: put scanned pages in the right order, cut a file so an upload form will accept it, place a name on a form without printing it, or see whether a &quot;compressed&quot; copy is actually smaller.
        </p>
        <p>
          The tools run in the browser. You pick a file on your device, the page builds a new PDF in that tab, and the result downloads to you. There is no account. The site does show ads, and the{" "}
          <Link href="/privacy-policy" className="font-medium text-orange-600 underline underline-offset-2">
            privacy policy
          </Link>{" "}
          says what those ads can see. They do not receive the PDF.
        </p>
        <p>
          There are eighteen tools, grouped by the job, not forty-eight near-copies of the same converter. The{" "}
          <Link href="/blog" className="font-medium text-orange-600 underline underline-offset-2">
            guides
          </Link>{" "}
          are written from files opened with the same libraries the tools use. Where a number appears, it was measured. Where a tool cannot do something, the guide says so. The method is on the{" "}
          <Link href="/how-we-test" className="font-medium text-orange-600 underline underline-offset-2">
            how we test
          </Link>{" "}
          page.
        </p>
      </div>
    </section>
  );
}
