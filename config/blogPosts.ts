import type { BlogCategorySlug } from "@/config/blogCategories";
import { newGuides } from "@/config/guides";

export type InlinePart = string | { href: string; label: string };

export type BlogBlock =
  | { type: "p"; parts: InlinePart[] }
  | { type: "h2"; text: string }
  | { type: "ul"; items: InlinePart[][] }
  | { type: "ol"; items: InlinePart[][] };

export type BlogToolLink = {
  href: string;
  label: string;
  description: string;
};

export type BlogPost = {
  slug: string;
  category: BlogCategorySlug;
  title: string;
  description: string;
  published: string;
  modified?: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  tools: BlogToolLink[];
  blocks: BlogBlock[];
};

export function inlineText(parts: InlinePart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

export function blogPostPlainText(post: BlogPost): string {
  const chunks: string[] = [];
  for (const block of post.blocks) {
    if (block.type === "h2") chunks.push(block.text);
    else if (block.type === "p") chunks.push(inlineText(block.parts));
    else chunks.push(...block.items.map(inlineText));
  }
  return chunks.join(" ");
}

export function blogPostWordCount(post: BlogPost): number {
  return blogPostPlainText(post).trim().split(/\s+/).filter(Boolean).length;
}

export function blogReadingMinutes(post: BlogPost): number {
  return Math.max(1, Math.round(blogPostWordCount(post) / 230));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function postsByDate(): BlogPost[] {
  return [...blogPosts].sort((a, b) => {
    const byDate = b.published.localeCompare(a.published);
    if (byDate !== 0) return byDate;
    return blogPosts.indexOf(a) - blogPosts.indexOf(b);
  });
}

export function postsInCategory(category: BlogCategorySlug): BlogPost[] {
  return postsByDate().filter((post) => post.category === category);
}

const existingGuides: BlogPost[] = [
  {
    slug: "how-to-merge-pdfs-in-your-browser",
    category: "how-to",
    title: "How to Merge PDFs in Your Browser",
    description:
      "Combine PDFs locally in your browser: set page order, keep only the pages you need, and check the file before you send it.",
    published: "2026-11-06",
    modified: "2026-12-15",
    image: "/img/blog/merge-pdfs.svg",
    imageAlt: "Illustration of two documents combining into one PDF",
    keywords: [
      "merge PDF in browser",
      "combine PDF without uploading",
      "private PDF merger",
      "QuickPDFKit merge PDF",
    ],
    tools: [
      {
        href: "/tools/merge-pdf",
        label: "Merge PDF",
        description: "Combine PDFs in the order you choose, with an optional page range on each file.",
      },
      {
        href: "/tools/jpg-to-pdf",
        label: "JPG to PDF",
        description: "Turn photos into PDF pages first. Merge PDF accepts PDF files only.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "People merge PDFs for ordinary reasons: a cover letter in front of a contract, three months of invoices in one packet, or a scan plus the form that explains it. The usual shortcut is a website that asks you to upload every file. That is a poor trade when the pages name a client, a patient, or a price. The ",
          { href: "/tools/merge-pdf", label: "Merge PDF" },
          " tool runs in the browser. You choose the files on your computer, the pages are copied into a new PDF in that tab, and the result downloads to your device. The file is not uploaded to QuickPDFKit for processing.",
        ],
      },
      {
        type: "h2",
        text: "When a browser merge is the right move",
      },
      {
        type: "p",
        parts: [
          "Use it when you already trust the computer you are sitting at and you want one file that reads in a set order. Skip it when the original has to stay a signed legal record. Copying pages into a new PDF does not bring bookmarks, fillable form fields, or a digital signature with the page. If a signature has to remain valid, leave that file untouched and send it beside the merged packet, or sign again after the pages are final. If you still have the Word or spreadsheet source, fix the document there and export one PDF. Merging a pile of bad exports is slower than exporting once.",
        ],
      },
      {
        type: "h2",
        text: "Put the pages in reading order",
      },
      {
        type: "p",
        parts: [
          "Open ",
          { href: "/tools/merge-pdf", label: "Merge PDF" },
          " and add the files. Drag them into the order a reader should see. The list is the document. A cover letter dropped under the appendix is the most common mistake, and it is easier to fix before you click than after someone else has the file.",
        ],
      },
      {
        type: "p",
        parts: [
          "Each file can take a page range. Leave the range blank to include every page. A range such as 1-3,5 keeps only those pages, counting from 1. Use that when a scan has a blank trailing page, or when you need the signature page and not the draft behind it. Ranges are also the clean way to pull one section out as a single PDF. The split tool, described in the guide to ",
          { href: "/blog/how-to-split-a-large-pdf-safely", label: "splitting a large PDF" },
          ", writes a separate file per page unless you group ranges on purpose.",
        ],
      },
      {
        type: "p",
        parts: [
          "Name the download before you merge. merged-document.pdf is hard to find on Thursday. A name like 2026-11-acme-packet.pdf tells you what it is. Name the source files before you drop them in, too. Scan_final and Scan_final2 are how the wrong draft gets included.",
        ],
      },
      {
        type: "h2",
        text: "Check the download before you send it",
      },
      {
        type: "p",
        parts: [
          "Open the result. Read the first page, each place two files meet, and the last page. Add up the pages you meant to include and compare that count with the new file. Look at headers and footers. A merged packet often repeats a client name from a file you meant to leave out.",
        ],
      },
      {
        type: "p",
        parts: [
          "If a source was password protected and would not open, the merge did not quietly skip it in a safe way. Unlock it in a viewer you already trust, merge the unlocked copy, and protect the result again if the packet still needs a password. Do not email the unlocked copy. The ",
          { href: "/blog/checklist-share-a-pdf-securely", label: "sharing checklist" },
          " covers where to send the password.",
        ],
      },
      {
        type: "h2",
        text: "Size, photos, and shared computers",
      },
      {
        type: "p",
        parts: [
          "Merging does not shrink anything. Five 8 MB scans become a file near 40 MB, plus a little overhead from the new file. If a mailbox rejects it, compress the finished packet and keep the uncompressed merge until you have looked at the smaller file. Browser compression rewrites the PDF structure. It does not re-encode photos, so a stack of scans may barely change size. The ",
          { href: "/blog/compress-a-pdf-without-uploading-it", label: "compression guide" },
          " explains how to tell a useful result from a file you should discard. If the size will not move, split the packet or send a link from storage you control.",
        ],
      },
      {
        type: "p",
        parts: [
          "Photos are not PDFs yet. Turn them into pages with ",
          { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
          " or ",
          { href: "/tools/image-to-pdf-converter", label: "Image to PDF" },
          ", which both have up and down buttons for order, then merge that PDF with the other files. Merge PDF itself only accepts PDF files, and it reorders them by dragging rows.",
        ],
      },
      {
        type: "p",
        parts: [
          "On a shared or borrowed computer, the finished file sits in the browser download folder next to anything else that was saved there. Move it to a private folder and remove the copy you do not need. Closing the tab drops the in-memory file. It does not empty Downloads.",
        ],
      },
    ],
  },
  {
    slug: "compress-a-pdf-without-uploading-it",
    category: "how-to",
    title: "Compress a PDF Without Uploading It",
    description:
      "Shrink a PDF in your browser, see what actually gets smaller, and keep the original when the rewrite does not help.",
    published: "2026-11-06",
    modified: "2026-12-15",
    image: "/img/blog/compress-pdf.svg",
    imageAlt: "Illustration of a large PDF reduced to a smaller file",
    keywords: [
      "compress PDF without uploading",
      "reduce PDF size in browser",
      "private PDF compressor",
      "QuickPDFKit compress PDF",
    ],
    tools: [
      {
        href: "/tools/compress-pdf",
        label: "Compress PDF",
        description: "Rebuild a PDF locally with object streams and compare the new size with the original.",
      },
      {
        href: "/blog/why-a-pdf-is-large",
        label: "Why a PDF is large",
        description: "Measured sizes for a text PDF and a photo page, including a second compress pass that did not move.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "A lot of compress-PDF sites upload the file, recompress the pictures on a server, and hand you a link. That can shrink a photo-heavy scan by a wide margin. It also means the document left your computer. QuickPDFKit compresses in the browser. You pick the file, the tab rewrites it, and the result downloads locally. The PDF is not uploaded to QuickPDFKit for processing. Treat the size change as something you measure, not as a promise.",
        ],
      },
      {
        type: "h2",
        text: "What gets smaller, and what does not",
      },
      {
        type: "p",
        parts: [
          { href: "/tools/compress-pdf", label: "Compress PDF" },
          " rebuilds the document and saves it with object streams, which packs the file's internal objects more tightly. That helps a PDF that was exported with loose structure. It does not resample the photos or scans embedded in the pages. A 20 MB contract scan is large because of the images, not because of the wrapper around them. Rewrapping it will not turn those images into smaller pictures.",
        ],
      },
      {
        type: "p",
        parts: [
          "There is one public compressor. It does not clear the author field, and it does not recompress photographs. The page shows the original size and the new size. If the new file is the same size or larger, keep the original. A measured photo page dropped by one byte. The numbers are in ",
          { href: "/blog/why-a-pdf-is-large", label: "why a PDF is large" },
          ".",
        ],
      },
      {
        type: "h2",
        text: "A practical pass",
      },
      {
        type: "ol",
        items: [
          [
            "Open the original and note the page count, a heading, and one page that contains a picture or a fine line. You need something to compare.",
          ],
          [
            "Open ",
            { href: "/tools/compress-pdf", label: "Compress PDF" },
            " and run it once. A second pass on an already rebuilt file is not a different operation.",
          ],
          [
            "Select the file from your device. The word upload on the page means choosing a local file. It does not send the PDF to a QuickPDFKit server.",
          ],
          [
            "Download the result and read the sizes on the page before you close it. Write down the reduction if there is one.",
          ],
          [
            "Open the new file. Check the page count, the page you flagged, and the last page. Select a sentence if the source had real text, and confirm it is still text.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Keep the original until the new file earns it",
      },
      {
        type: "p",
        parts: [
          "Do not delete the source in the same minute you download the compressed copy. Three checks decide it. The page count matches. The pages you sampled still look right. The new file is actually smaller. If any of those fail, discard the new file and send or archive the original.",
        ],
      },
      {
        type: "p",
        parts: [
          "Compress PDF does not blank the author, title, or producer fields. If a staff name in document properties matters, check those properties in a viewer and decide whether the original should go out at all. The ",
          { href: "/blog/checklist-share-a-pdf-securely", label: "sharing checklist" },
          " puts metadata in the wider list of things to review before a file goes out.",
        ],
      },
      {
        type: "h2",
        text: "When shrinking is the wrong goal",
      },
      {
        type: "p",
        parts: [
          "Mailboxes often stop at 10 MB or 25 MB. If a scan will not shrink, the limit is the pictures, and another pass through the same tool will not change that. Split the file into parts and send the parts, or reduce the resolution in the app that created the scan. ",
          { href: "/blog/how-to-split-a-large-pdf-safely", label: "Splitting a large PDF" },
          " covers how the page cuts work. Compressing after you ",
          { href: "/blog/how-to-merge-pdfs-in-your-browser", label: "merge" },
          " is usually better than compressing each piece and then merging the compressed files, because you can judge one result.",
        ],
      },
      {
        type: "p",
        parts: [
          "Browser processing does not protect a file you then attach to an open email thread, and it does not remove the download from a shared computer. Close the tab and delete the copies in Downloads when you are finished. If the document is sensitive enough that a password matters, add that after you are happy with the size, and keep an unprotected original somewhere only you can open.",
        ],
      },
    ],
  },
  {
    slug: "pdf-vs-word-when-to-convert",
    category: "comparisons",
    title: "PDF vs Word: When to Convert",
    description:
      "Choose PDF or Word for the job you actually have, and convert only when the other format solves a real problem.",
    published: "2026-11-06",
    image: "/img/blog/pdf-vs-word.svg",
    imageAlt: "Illustration of a PDF document beside a Word document",
    keywords: [
      "PDF vs Word",
      "when to convert PDF to Word",
      "Word to PDF",
      "QuickPDFKit PDF converter",
    ],
    tools: [
      {
        href: "/tools/convert-pdf-to-word",
        label: "PDF to Word",
        description: "Extract the text of a PDF into a Word file. Images and complex layouts are not preserved.",
      },
      {
        href: "/tools/word-to-pdf",
        label: "Word to PDF",
        description: "Turn a Word document into a PDF in the browser. Check the preview before you send it.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "People convert out of habit. A PDF arrives, they turn it into Word, edit one line, and export a PDF that no longer matches the original. The two formats solve different problems. Pick the one that matches the job, then convert only for that reason. Both QuickPDFKit converters run in the browser, so the file is not uploaded for processing. Local conversion does not make a lossy conversion accurate. You still have to read the result.",
        ],
      },
      {
        type: "h2",
        text: "Leave it as a PDF when the layout is the point",
      },
      {
        type: "p",
        parts: [
          "Invoices, signed agreements, forms, slide handouts, and anything you will print or archive belong in PDF. The reader sees the line breaks you approved. They may be able to copy text, but they are not invited to reflow the document. If you already have a finished PDF and you only need to send it, do not convert it. Conversion is a new file with new chances to drop a total, a page, or a signature image.",
        ],
      },
      {
        type: "h2",
        text: "Use Word while the sentences are still changing",
      },
      {
        type: "p",
        parts: [
          "Drafts, policies under review, and letters you will revise next week are easier in a word processor. Comments, tracked changes, and styles belong there. A PDF is a poor place to rewrite a paragraph. If you wrote the document, the Word file is the source. Fix the typo there and export again. Round-tripping through PDF to repair one word usually costs more time than it saves, and it throws away layout you already had.",
        ],
      },
      {
        type: "h2",
        text: "Convert PDF to Word only for the text",
      },
      {
        type: "p",
        parts: [
          { href: "/tools/convert-pdf-to-word", label: "PDF to Word" },
          " reads the text from each page and writes a Word file. It is the right move for a report you must edit when you do not have the source. It is the wrong move for a designed brochure. Images, complex tables, and special layouts are not preserved. Columns can come out as one stream of text. A scanned page with no text layer comes out empty or nearly empty, because there is no text to extract. If the preview looks sparse, the PDF is probably a picture of a page. Converting it will not create an article you can edit. You would need a transcription of that scan, which this tool does not do.",
        ],
      },
      {
        type: "p",
        parts: [
          "After a PDF-to-Word conversion, check names, dates, totals, and clause numbers before you trust the paragraphs around them. Check whether a heading is still a heading and whether a table is still a table or has become a line of words. If a signature image disappeared, the PDF was the record. Do not replace a signed PDF with the converted Word file.",
        ],
      },
      {
        type: "h2",
        text: "Convert Word to PDF when you are done editing",
      },
      {
        type: "p",
        parts: [
          { href: "/tools/word-to-pdf", label: "Word to PDF" },
          " turns the document into a PDF you can download locally, so someone can open it without Word. It is aimed at documents with ordinary formatting. Complex formatting, some images, headers, footers, and page numbers may not transfer cleanly. Read the preview before you download. Then open the PDF and compare it with the Word file: headings, page breaks, tables, and the last page. If the layout is contractual, compare page by page. A shifted clause is worse than sending the Word file to someone who can open it.",
        ],
      },
      {
        type: "h2",
        text: "A simple rule",
      },
      {
        type: "ul",
        items: [
          [
            "Still editing the sentences: stay in Word, or convert from PDF once, edit, then export.",
          ],
          [
            "Sending a finished copy: PDF. Keep the Word file as the source if another round of edits is likely.",
          ],
          [
            "One typo in a file you wrote: fix the source. Do not convert the PDF back to Word for that.",
          ],
          [
            "Need a smaller finished PDF: export first, then ",
            { href: "/blog/compress-a-pdf-without-uploading-it", label: "compress the PDF" },
            " and keep the export if the smaller file is not actually smaller or no longer matches.",
          ],
          [
            "Need a few pages, not a conversion: ",
            { href: "/blog/how-to-split-a-large-pdf-safely", label: "split or extract those pages" },
            " instead of turning the whole document into Word.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "A contract you would not upload to a random converter is a reasonable file to convert here. The download still remains on the computer. On a shared machine, move it out of the public Downloads folder when you are done, the same way you would after a merge or a split.",
        ],
      },
    ],
  },
  {
    slug: "how-to-split-a-large-pdf-safely",
    category: "how-to",
    title: "How to Split a Large PDF Safely",
    description:
      "Cut a large PDF into the pages you mean to share, without uploading it, and check the edges of every piece.",
    published: "2026-11-06",
    modified: "2026-12-15",
    image: "/img/blog/split-pdf.svg",
    imageAlt: "Illustration of one PDF divided into smaller documents",
    keywords: [
      "split PDF safely",
      "split large PDF in browser",
      "extract PDF pages",
      "QuickPDFKit split PDF",
    ],
    tools: [
      {
        href: "/tools/split-pdf-online",
        label: "Split PDF",
        description: "Save selected pages as separate files, or group ranges into multi-page PDFs.",
      },
      {
        href: "/blog/split-a-pdf-to-fit-a-size-limit",
        label: "Split a PDF to fit a size limit",
        description: "Measured part sizes for an eight-page photo PDF against 10,000,000-byte and 25,000,000-byte caps.",
      },
      {
        href: "/tools/merge-pdf",
        label: "Merge PDF",
        description: "Pull one page range, such as 4-6, into a single smaller PDF.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "A 200-page export is awkward to email, awkward to review, and a poor file to hand to a site that wants the whole thing before it will cut out ten pages. Splitting in the browser keeps the document on the machine that already has it. You choose the pages, the tool builds new PDFs locally, and you download the pieces. Decide the cut before you open the tool. The wrong mode produces a folder of single pages when you wanted one excerpt, or one excerpt when you wanted a stack of receipts.",
        ],
      },
      {
        type: "h2",
        text: "One smaller PDF from a few pages",
      },
      {
        type: "p",
        parts: [
          "A client asked for the signature page and the fee schedule. You do not need to send the other 80 pages, and you want those two sections in one file. Use ",
          { href: "/tools/merge-pdf", label: "Merge PDF" },
          " with a single source and a page range such as 4-6 or 2,14-16. Leave every other file out. The range keeps those pages, in order, in one download. That is the reliable way to extract a section without splitting it into one file per page.",
        ],
      },
      {
        type: "h2",
        text: "One file per page",
      },
      {
        type: "p",
        parts: [
          { href: "/tools/split-pdf-online", label: "Split PDF" },
          " is built for separate files. Select the pages you want, or switch to individual mode for every page. Each chosen page downloads on its own, named with its page number. A custom range without a vertical bar does the same: 1-3 becomes three single-page PDFs, not one three-page file. That is what you want for a packet of scanned receipts. It is a mess if you wanted a chapter. Allow the browser to download multiple files when it asks. Name and file the downloads immediately. Fifty files called page-1.pdf will not stay organized.",
        ],
      },
      {
        type: "h2",
        text: "Several multi-page files, or equal parts",
      },
      {
        type: "p",
        parts: [
          "When you know the sections, use the custom range and separate groups with a vertical bar. The placeholder on the tool shows the pattern: 1-3 | 4-6 creates two files, one for each group. Check the thumbnails against those numbers before you start. A range that is off by one page is enough to send the wrong exhibit.",
        ],
      },
      {
        type: "p",
        parts: [
          "A size cap is a different problem from a page range. ",
          { href: "/tools/split-pdf-online", label: "Split PDF" },
          " writes the groups you type, separated with a vertical bar, and each group is its own file. It does not aim at a byte limit. A part full of photos can still be over the limit while a part full of text is tiny. Check the size of each download. The measured example, an eight-page photo PDF, is in ",
          { href: "/blog/split-a-pdf-to-fit-a-size-limit", label: "split a PDF to fit a size limit" },
          ".",
        ],
      },
      {
        type: "h2",
        text: "Checks that matter more than the click",
      },
      {
        type: "ul",
        items: [
          [
            "Note the original page count. After the split, the pieces should account for the pages you meant to include, not necessarily every page.",
          ],
          [
            "Read the first and last page of each piece. Splits fail at the boundary: the last page of part 1 repeated, or the first page of part 2 missing.",
          ],
          [
            "Do not split a password-protected file until you can open it. If the tool cannot read the PDF, forcing another tool is not a workaround.",
          ],
          [
            "Large files use memory in the tab. Close other heavy tabs first. If the browser stalls, split a smaller range instead of the whole book in one pass.",
          ],
          [
            "Splitting is not redaction. A page you left out is absent, which is what you want. Text on a page you included is still there, including a header that names the client. Read headers and footers before you call something a small excerpt.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "The new files land in Downloads. On a shared computer, move them to a private folder and remove the copies you do not need. If the piece is still sensitive, protect it or watermark it after the split, using the steps in the ",
          { href: "/blog/checklist-share-a-pdf-securely", label: "sharing checklist" },
          ". Keep the full original. A forgotten password on a split piece is not recoverable from the browser tool.",
        ],
      },
      {
        type: "p",
        parts: [
          "Leave a signed agreement whole. Sending only the signature page without the terms is how disputes start. Split for convenience, and keep the full file as the copy of record. If you later need the pieces back together, ",
          { href: "/blog/how-to-merge-pdfs-in-your-browser", label: "merge them in order" },
          " and check the joins.",
        ],
      },
    ],
  },
  {
    slug: "checklist-share-a-pdf-securely",
    category: "how-to",
    title: "Checklist: Share a PDF Securely",
    description:
      "Ten checks before you send a PDF: the right file, extra pages, metadata, watermarks, passwords, and the channel you use.",
    published: "2026-11-06",
    modified: "2026-12-15",
    image: "/img/blog/share-pdf-securely.svg",
    imageAlt: "Illustration of a locked PDF marked as a draft",
    keywords: [
      "share a PDF securely",
      "password protect PDF",
      "PDF metadata",
      "QuickPDFKit protect PDF",
    ],
    tools: [
      {
        href: "/tools/protect-pdf",
        label: "Protect PDF",
        description: "Add a password in the browser for ordinary sharing. Keep an unprotected copy you can still open.",
      },
      {
        href: "/tools/add-watermark-to-pdf",
        label: "Add a watermark",
        description: "Mark a copy as a draft or with the recipient's name so a forward is obvious.",
      },
      {
        href: "/tools/sign-pdf",
        label: "Sign PDF",
        description: "Place a signature image on the page. This is not a certificate-backed digital signature.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "The attachment is the wrong version, the file still lists an internal project in its document info, or the password travels in the same email as the file. This is the short list of what to do before you hit send. Work on a copy and keep the original until that copy is the one you meant to send. These steps run in the browser, so the PDF is not uploaded to QuickPDFKit.",
        ],
      },
      {
        type: "h2",
        text: "The file itself",
      },
      {
        type: "ol",
        items: [
          [
            "Confirm it is the right file. Open it. Check the title page, the date, and the last page. The filename is not proof. A name like Draft_final_v7.pdf has been the wrong file often enough to deserve the extra look.",
          ],
          [
            "Remove pages the recipient should not see. ",
            { href: "/blog/how-to-split-a-large-pdf-safely", label: "Split out the pages that belong in this share" },
            ". If a paragraph is confidential, delete it in the source and export again. Covering text with a white box is not removal. A later reader can still select or uncover it.",
          ],
          [
            "Read headers, footers, and the file name. An excerpt can still name a client you did not intend to disclose. Rename the download to something that is accurate and not more revealing than the document.",
          ],
          [
            "Decide whether document info matters. PDFs often store an author, a title, and the app that created them. That can reveal a staff name or an internal project. ",
            { href: "/tools/compress-pdf", label: "Compress PDF" },
            " does not clear those fields. Open the file in a viewer and read Document Properties before you send it. If the author line has to go, edit the source and export again. What actually gets smaller is covered in the ",
            { href: "/blog/compress-a-pdf-without-uploading-it", label: "compression guide" },
            ".",
          ],
        ],
      },
      {
        type: "h2",
        text: "Marks, passwords, and signatures",
      },
      {
        type: "ol",
        items: [
          [
            "Mark drafts visibly. A watermark such as DRAFT, or the recipient's name, makes a forwarded file easier to recognize. ",
            { href: "/tools/add-watermark-to-pdf", label: "Add a watermark" },
            " can place text or an image across the pages. It does not stop copying or a screenshot. It makes an accidental forward obvious. Watermark the copy, not the archive original, unless the archive should carry the mark too.",
          ],
          [
            "Add a password only when it helps. A password stops a casual forward from opening. ",
            { href: "/tools/protect-pdf", label: "Protect PDF" },
            " applies that password in the browser. Use at least 6 characters, and use a password you have not used elsewhere. This is basic protection for ordinary sharing, not a substitute for a managed encryption system. A PDF permission flag is a weak barrier."
          ],
          [
            "Send the password by a different channel than the file. The file by email, the password by a call or a separate message. A password in the same email is not a control. Store the password yourself. If you lose it, the browser tool cannot recover the file. Keep an unprotected copy in a place only you can open.",
          ],
          [
            "Sign when the visible signature is what the packet needs, and only after the text has stopped changing. ",
            { href: "/tools/sign-pdf", label: "Sign PDF" },
            " places a signature image on the page. It is not a certificate-backed digital signature, and it will not prove later that the file was unchanged. For an agreement that needs that kind of signature, use a signing service that issues a certificate. Do not merge, split, or convert a file after you have signed the version people will keep.",
          ],
        ],
      },
      {
        type: "h2",
        text: "The way it leaves",
      },
      {
        type: "ol",
        items: [
          [
            "Choose the channel for the contents. Email is fine for ordinary business files. For anything you would not want in a forwarded thread, use a share the recipient must sign in to open, and set it to expire. A public link with no password is a publication.",
          ],
          [
            "Send the smallest correct copy. Compress only if the rewrite actually shrinks the file and the pages still match. If it does not shrink, send the original or a split excerpt. Do not attach both a compressed and an uncompressed version unless you mean to give the recipient a choice.",
          ],
          [
            "After it leaves, tidy up. Remove the export from Downloads on a shared machine. If you sent the wrong file, say so in the same thread and send the correction. Asking someone to ignore the last attachment, without a replacement, leaves the wrong file as the one they will open.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "If you only do three things, open the file, remove the pages that do not belong, and send any password by a second channel. The rest of the list is how you avoid the quieter mistakes: metadata, a draft that looks final, and a signature image that people will treat as more than it is. How QuickPDFKit handles pages and files is also described in the ",
          { href: "/privacy-policy", label: "privacy policy" },
          ".",
        ],
      },
    ],
  },
  {
    slug: "is-it-safe-to-use-online-pdf-tools",
    category: "explainers",
    title: "Is It Safe to Use Online PDF Tools?",
    description:
      "What happens to a file on an upload site versus a tool that runs in the browser, and what ads and analytics still see.",
    published: "2026-11-26",
    image: "/img/blog/safe-pdf-tools.svg",
    imageAlt: "Illustration of a PDF staying on a laptop while a browser window is open",
    keywords: [
      "are online PDF tools safe",
      "in-browser PDF processing",
      "PDF tools without uploading",
      "QuickPDFKit privacy",
    ],
    tools: [
      {
        href: "/tools/merge-pdf",
        label: "Merge PDF",
        description: "Combine PDFs in the browser. The files are read in the tab, not uploaded to QuickPDFKit.",
      },
      {
        href: "/tools/protect-pdf",
        label: "Protect PDF",
        description: "Add a password locally. The password is not sent to QuickPDFKit and cannot be recovered here.",
      },
      {
        href: "/privacy-policy",
        label: "Privacy policy",
        description: "How files, email, Google Analytics, and Google AdSense are handled on this site.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "People ask whether an online PDF tool is safe because the honest answer depends on which computer does the work. A lot of sites take the file, process it on a server, and give you a download link. QuickPDFKit does the work in the browser tab. Those are different risks. This guide is about that difference, including the parts that still leave your device even when the PDF does not.",
        ],
      },
      {
        type: "h2",
        text: "What an upload site actually does",
      },
      {
        type: "p",
        parts: [
          "On a typical upload converter you choose a file and the browser sends the bytes to someone else's machine. That machine merges, compresses, or converts, writes a result, and lets you fetch it. For a shopping list this is often fine. For a contract, a medical letter, a tax form, or a scan of an ID, you have just made a copy on a computer you do not control. You are trusting that operator's storage, their staff, their logs, their retention period, and every other company they use. A privacy policy that says files are deleted after two hours is a promise about their behavior. It is not a property of the file.",
        ],
      },
      {
        type: "p",
        parts: [
          "You can sometimes see the difference without reading source code. If the page spends a long time on 'uploading' before any preview appears, the file is leaving. If the result comes back as a link on their domain rather than a normal browser download of a file your tab just built, the result lived on their server at least briefly. None of that makes the operator malicious. It does mean the document was not private to your machine.",
        ],
      },
      {
        type: "h2",
        text: "What in-browser processing means here",
      },
      {
        type: "p",
        parts: [
          "A QuickPDFKit tool loads as a web page. When you pick a file, the browser reads it with the File API. The page then uses libraries that run in the tab, mainly pdf-lib and PDF.js, to copy pages, draw a preview, or write a new PDF. The download is produced by the tab and saved by your browser. The PDF is not posted to QuickPDFKit for processing. There is no account the file could be filed under, because there are no accounts.",
        ],
      },
      {
        type: "p",
        parts: [
          "That is why a password you type into ",
          { href: "/tools/protect-pdf", label: "Protect PDF" },
          " cannot be reset from this site. The password is used in the tab to encrypt the download. We never receive it. It is also why closing the tab does not 'delete your upload.' There was no upload to delete. The file in your downloads folder is still there until you move or delete it, which matters on a shared computer.",
        ],
      },
      {
        type: "h2",
        text: "What still leaves the device",
      },
      {
        type: "p",
        parts: [
          "Loading the website is ordinary web traffic. Your browser requests HTML, scripts, and images from the host that serves the site. That request does not include the PDF you have not picked yet, and picking a file does not add the PDF to those requests. Two other Google services do run on the pages, and they are not the same thing as file processing.",
        ],
      },
      {
        type: "ul",
        items: [
          [
            "Google AdSense can set third-party cookies and show personalised ads based on visits to this site and other sites. You can turn personalised ads off at Google's ad settings. The cookie policy links there and to Google's advertising policy.",
          ],
          [
            "Google Analytics measures page visits: which pages loaded, roughly what kind of browser, and approximate location from the IP address. It does not receive the contents of the PDF. You can block it in the browser or with Google's analytics opt-out add-on.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "If you email hello@quickpdfkit.com, that message is email. Do not attach the private PDF. Describe the tool and what the page did. The contact form only opens your mail app. It does not store a copy on a form backend.",
        ],
      },
      {
        type: "h2",
        text: "What local processing does not protect you from",
      },
      {
        type: "p",
        parts: [
          "The browser is only as private as the computer it runs on. Malware that can read your files can read the PDF before you open the tool and the download after. A person looking at your screen can read the preview. A browser extension with broad permissions can see page content. In-browser processing does not encrypt your disk, and it does not stop you from emailing the download to the wrong person.",
        ],
      },
      {
        type: "p",
        parts: [
          "It also does not make a weak tool into a strong one. ",
          { href: "/tools/sign-pdf", label: "Sign PDF" },
          " places a drawn, typed, or image mark on the page. A reader will not show that as a verified certificate. ",
          { href: "/tools/crop-pdf", label: "Crop PDF" },
          " changes the visible crop box. It does not promise that the trimmed edge was shredded out of the file. ",
          { href: "/tools/compress-pdf", label: "Compress PDF" },
          " rewrites structure and does not recompress photographs, so a scan may not get smaller. Safety of the transport is a separate question from whether the output is what you meant.",
        ],
      },
      {
        type: "h2",
        text: "When a browser tool is the wrong place",
      },
      {
        type: "p",
        parts: [
          "Use a desktop application you already trust, or the original program, when the job needs something these pages do not do. A certified digital signature, optical character recognition of a scan, a print-ready PDF with real text from Word, or a faithful rebuild of a designed brochure are those jobs. Word to PDF on this site is a snapshot of an HTML preview. PDF to Word extracts a text layer and drops layout. If the file is the record that has to stay signed, do not merge or split it and then treat the copy as the original.",
        ],
      },
      {
        type: "p",
        parts: [
          "A browser tool is a good fit when you are on a machine you trust, the file is yours to change, and you can open the download before you send it. That is the ordinary case: a packet of invoices, a photo of a receipt, a sideways scan, a draft watermark. The ",
          { href: "/blog/checklist-share-a-pdf-securely", label: "sharing checklist" },
          " is the list to run after the file looks right and before it goes to someone else.",
        ],
      },
      {
        type: "h2",
        text: "A practical way to decide",
      },
      {
        type: "ol",
        items: [
          [
            "Read the tool page, not only the button. The guides under the main tools say what the code does, including the limits. A page that promises 'military-grade' handling of a file it never receives is advertising, not a description.",
          ],
          [
            "Prefer a tool that never needs the file to leave, when the contents are sensitive and the job is one the browser can actually do.",
          ],
          [
            "Keep the original until the download opens and the pages match what you wanted. Local processing can still produce a bad file.",
          ],
          [
            "On a shared computer, move the download out of the shared downloads folder and close the tab.",
          ],
          [
            "If you need a record of how this site treats ads and analytics, use the privacy policy rather than a slogan in a footer.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "The useful test is simple. If the document would bother you sitting on a stranger's disk, do not upload it. If the job is a merge, a split, a rotation, a crop, or a password you can test yourself, do it in the browser and check the file that lands on your machine. That is the sense in which these tools are safe, and the sense in which they are not magic.",
        ],
      },
    ],
  },
  {
    slug: "clean-up-a-scanned-pdf",
    category: "how-to",
    title: "How to Clean Up a Scanned PDF Before You Send It",
    description:
      "Turn sideways scans upright, trim the dirty edge, drop blank pages, and add page numbers that match the file you will actually send.",
    published: "2026-11-26",
    image: "/img/blog/clean-scan.svg",
    imageAlt: "Illustration of a tilted scan being straightened on a page",
    keywords: [
      "clean up a scanned PDF",
      "rotate a scanned PDF",
      "crop a scanned PDF",
      "add page numbers to a scan",
    ],
    tools: [
      {
        href: "/tools/rotate-pdf",
        label: "Rotate PDF",
        description: "Turn pages 90 degrees at a time, one page or every page, and download a new PDF.",
      },
      {
        href: "/tools/crop-pdf",
        label: "Crop PDF",
        description: "Set the visible crop box after the pages are upright. Cropping does not shred hidden content.",
      },
      {
        href: "/tools/remove-pdf-pages",
        label: "Remove PDF pages",
        description: "Drop blank scanner pages and keep the rest as one PDF.",
      },
      {
        href: "/tools/add-page-number-to-pdf",
        label: "Add page numbers",
        description: "Stamp n / total on every page after the file is in its final shape.",
      },
    ],
    blocks: [
      {
        type: "p",
        parts: [
          "A phone scan often arrives as a PDF that is sideways, has a black strip down one edge, includes the table the paper was sitting on, and ends with a blank page. You can send it like that. Most of the time you should not. The cleanup is a short sequence, and the order matters, because each tool on QuickPDFKit writes a new file rather than editing the original in place. Do the steps in the order below and always feed the next tool the download you just checked.",
        ],
      },
      {
        type: "h2",
        text: "Start from the scan, and keep it",
      },
      {
        type: "p",
        parts: [
          "Copy the scan somewhere you can find it, with a name that says it is untouched. Something like 2026-11-lease-scan-original.pdf is enough. Every later file is a derivative. If a crop clips a signature or a rotation goes one click too far, you still have the scan. Do not 'save over' the original by downloading a new file with the same name into the same folder and agreeing when the browser asks to replace it.",
        ],
      },
      {
        type: "p",
        parts: [
          "Open the original and note three things before you change anything. Which pages are sideways, and are they all sideways by the same amount? Is the dirty edge the same on every page, or only on the cover? Are there blank pages, duplicate covers, or a photo of the desk at the end? Write the page numbers down. A twelve-page scan that should be nine pages is easier to check if you knew that before you started clicking.",
        ],
      },
      {
        type: "h2",
        text: "Rotate before you crop",
      },
      {
        type: "p",
        parts: [
          "Open ",
          { href: "/tools/rotate-pdf", label: "Rotate PDF" },
          " and load the original. The buttons turn a page 90 degrees left or right. If every page is off by the same turn, switch on apply-to-all and click once. If only the appendix is landscape, leave apply-to-all off and turn that page alone. Each click adds another 90 degrees. Four clicks brings you back to the start. Reset is there when you overshoot.",
        ],
      },
      {
        type: "p",
        parts: [
          "Download and open the rotated file in the viewer you will actually use to send it, not only in the preview. The angle written into the file is the one you set in that session. A scan that already carried a rotation flag can look fixed in one window and wrong in another. If it is wrong, go back to the original and try again. Do not rotate the rotated file a second time unless you mean to add another turn.",
        ],
      },
      {
        type: "p",
        parts: [
          "Rotation does not make a photo of text into selectable text, and it cannot straighten a page that is two degrees off level. If the paper was photographed at a slant, fix that in the camera roll and make the PDF again, or accept the slant. There is no one-degree control on the rotate page.",
        ],
      },
      {
        type: "h2",
        text: "Crop the edge you can see",
      },
      {
        type: "p",
        parts: [
          "Open the rotated download in ",
          { href: "/tools/crop-pdf", label: "Crop PDF" },
          ". Draw the rectangle around the paper, not around a single paragraph. Leave a small margin so letters are not cut off. If every page has the same scanner border, apply that rectangle to all pages. If the cover was shot wider than the rest, crop the cover on its own and then the body.",
        ],
      },
      {
        type: "p",
        parts: [
          "The tool sets the crop box, which is what viewers display. It does not reliably delete the pixels outside the rectangle. That is fine when you are trimming a black edge. It is not fine when you are trying to hide a sentence. Do not crop out an account number and then treat the file as redacted. If the hidden region must be gone, you need a process that renders a new image of only the visible page, and you still have to check it. For a normal scan cleanup, open the download and confirm the paper fills the page without clipping a signature.",
        ],
      },
      {
        type: "h2",
        text: "Remove pages that are not part of the document",
      },
      {
        type: "p",
        parts: [
          "Blank trailing pages and a second photo of the same sheet should go before you number anything. ",
          { href: "/tools/remove-pdf-pages", label: "Remove PDF pages" },
          " can drop the pages you select, or keep only the pages you select. Check which mode you are in. Selecting page 1 in the wrong mode either deletes the cover or deletes everything except the cover. The original scan is still in the folder you set aside. The download is a shorter copy.",
        ],
      },
      {
        type: "p",
        parts: [
          "Count the pages in the download. If you started with 12 and removed 3, you want 9. Open the page before and after each gap so you did not drop the signature page that looked blank in a thumbnail. Thumbnails hide faint pencil and page numbers that were already printed on the paper.",
        ],
      },
      {
        type: "h2",
        text: "Number the file you will send, not the file you started with",
      },
      {
        type: "p",
        parts: [
          "Page numbers come last because the label includes the total. ",
          { href: "/tools/add-page-number-to-pdf", label: "Add page numbers" },
          " writes '3 / 9' in Helvetica at an edge you choose, on every page, starting at 1. It cannot skip a cover and it cannot start at a number you type. If the cover must stay clean, number the body only and accept that those numbers describe the body, or live with a number on the cover. Adding numbers before you delete a blank page leaves a wrong total and a gap.",
        ],
      },
      {
        type: "p",
        parts: [
          "The number is drawn on top of the page. A busy footer will collide with a bottom-center label. Use the top edge, or crop a little more margin and number again from the unnumbered file. Do not run numbering twice on the same download or you will stack two labels. Also remember that a number printed on the paper itself, as part of the scan, does not update. The new label is an extra stamp.",
        ],
      },
      {
        type: "h2",
        text: "Look at the file as a recipient",
      },
      {
        type: "ol",
        items: [
          [
            "Open the final download from the downloads folder, not from the tool preview. Check page 1, a middle page, and the last page.",
          ],
          [
            "Confirm every page is upright, the text is not clipped, and the page count in the viewer matches the 'n / total' label.",
          ],
          [
            "If you are sending a subset, extract those pages only after this cleanup, or do the cleanup on the subset. Do not make the recipient inherit your blank pages.",
          ],
          [
            "If the scan is a stack of photographs and the PDF is enormous, know that compressing it here will probably not help much. The size is the pictures. Rescan smaller if the mailbox rejects it.",
          ],
          [
            "Rename the final file so it does not say 'scan' or 'final-final'. Keep the original until the recipient confirms they can read it.",
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "That sequence is the whole job: keep the original, rotate, crop, remove the pages that are not the document, then number. Each step is a new file made in the browser. None of them needs the scan to be uploaded. The result is still a scan. It will not become a Word document with real paragraphs unless the PDF already has a text layer, which a photo of paper usually does not. For sending, a clean upright scan with an honest page count is enough.",
        ],
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [...newGuides, ...existingGuides];
