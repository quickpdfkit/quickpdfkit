import Link from "next/link";

export default function HowWeTest() {
  return (
    <section className="py-32 px-4 bg-gradient-to-br from-orange-50 via-white to-gray-50">
      <article className="max-w-3xl mx-auto space-y-8 text-gray-700 leading-7">
        <header className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
            How we <span className="text-orange-500">test</span>
          </h1>
          <p className="text-lg leading-8">
            The tools run in your browser. The numbers in the guides come from sample files opened with the same libraries, on 15 December 2026. This page says what that covers and what it does not.
          </p>
        </header>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Where a tool runs</h2>
          <p>
            A QuickPDFKit page loads in the browser. When you pick a file, the page reads it with the File API. pdf-lib copies pages, draws text, and writes the download. PDF.js renders previews and, on PDF to JPG, draws pages to a canvas. JPG to PDF and Image to PDF draw each picture to a canvas, export PNG, and embed that PNG. Word to PDF uses Mammoth to make HTML, then draws a picture of that preview. Protect PDF uses pdf-lib-plus-encrypt.
          </p>
          <p>
            None of those steps upload the PDF to QuickPDFKit. Closing the tab drops the in-memory copy. It does not delete the file in your downloads folder. The{" "}
            <Link href="/privacy-policy" className="font-medium text-orange-600 underline underline-offset-2">privacy policy</Link>{" "}
            covers ads and analytics, which are separate from file processing.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Where a guide&apos;s numbers come from</h2>
          <p>
            Guides that cite a byte count, a DPI, or an error string are reporting a run of those libraries on files made for the test. The script is <span className="font-mono text-sm">scripts/measure-guides.mjs</span> in the site repository. It uses pdf-lib, pdf-lib-plus-encrypt, PDF.js 5.4.394 (the legacy build, so it can run under Node), the docx package for one DOCX, and a canvas to perform the PNG re-encode the image tools do in the browser.
          </p>
          <p>
            The samples were not customer files. They were a short letter, a longer text PDF, random-pixel images so the pictures would not shrink for free, three pictures of the same invoice line at different pixel sizes, four labeled one-page scans, a one-field form, an encrypted copy of a one-page PDF, a truncated copy, an empty buffer, and an HTML buffer with a PDF name. The password used in the encryption test was a sample string, not a password from a real document.
          </p>
          <p>
            PDF.js error text is quoted from that run: empty file, invalid structure, and &quot;No password given.&quot; pdf-lib&apos;s messages are quoted the same way. DPI is image width divided by the drawn width in inches, using the 20-point margin and A4 page the JPG to PDF tool uses. It is arithmetic on the fit rectangle, not a measurement of a printed page with a loupe.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">What was not tested</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>No mail server was sent a message. Caps such as 10,000,000 bytes are thresholds the part sizes were compared with, not a reading of Gmail&apos;s checker.</li>
            <li>No phone was used for the merge-order test. The order result is pdf-lib copying pages in a list. The note about drag versus up and down buttons is from the controls in the page source, not from a touch lab.</li>
            <li>No PDF/A validator was run. The PDF/A guide searched the bytes of a pdf-lib file for the markers a PDF/A file carries and did not find them.</li>
            <li>Form filling was checked by reading the field value back and by asking PDF.js for page text. The page was not screenshotted in Acrobat.</li>
            <li>There is no panel of users, no accessibility audit, and no claim that every browser paints a canvas the same way. The canvas step used a Node canvas as a stand-in for the browser canvas the tools use.</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">How a tool page is checked</h2>
          <p>
            Each of the eighteen tools has a written guide on its own URL. The widget is loaded with <span className="font-mono text-sm">next/dynamic</span> and server rendering turned off, because PDF.js pulls in browser globals that crash a server render. A change to a tool is checked by opening that page, running the operation on a local file, and reading the download. Guides are updated when the operation they describe changes. The published date on an older guide is the day it was added to the repository. If the wording changed later, the page shows an updated date.
          </p>
          <p>
            <Link href="/about/haitham-maj" className="font-medium text-orange-600 underline underline-offset-2">Haitham Maj</Link>{" "}
            writes and runs these checks. If a number on a guide looks wrong against a file you made, write to the address on the{" "}
            <Link href="/contact" className="font-medium text-orange-600 underline underline-offset-2">contact page</Link>{" "}
            and describe the tool. Do not attach the private file.
          </p>
        </div>
      </article>
    </section>
  );
}
