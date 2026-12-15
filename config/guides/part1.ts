import type { BlogPost } from "@/config/blogPosts";

export const wontOpen: BlogPost = {
  slug: "why-a-pdf-wont-open",
  category: "troubleshooting",
  title: "Why a PDF Won't Open, and How to Tell Which Failure You Have",
  description:
    "Empty files, renamed HTML, truncated downloads, and password prompts fail in different ways. These are the exact errors PDF.js and pdf-lib returned on sample files.",
  published: "2026-12-15",
  image: "/img/blog/pdf-wont-open.svg",
  imageAlt: "A document icon with a broken corner next to a password field",
  keywords: [
    "PDF won't open",
    "invalid PDF structure",
    "PDF no password given",
    "truncated PDF download",
  ],
  tools: [
    {
      href: "/tools/protect-pdf",
      label: "Protect PDF",
      description: "Adds the password that later produces a PasswordException if you open the file here without it.",
    },
    {
      href: "/tools/compress-pdf",
      label: "Compress PDF",
      description: "Needs a PDF that pdf-lib can parse. A truncated or HTML file fails before any size comparison.",
    },
    {
      href: "/tools/edit-pdf",
      label: "Edit PDF",
      description: "Renders pages with PDF.js. The same library refused the broken samples below.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "A PDF that will not open is not one problem. I made four bad files and one good file, then opened each with PDF.js 5.4.394 and with pdf-lib 1.17.1, the same two libraries QuickPDFKit uses in the browser. The good file was an 850-byte, one-page PDF whose header is %PDF-1.7. Both libraries opened it and reported one page. The failures were an empty file, a 59-byte HTML document with a .pdf name, a copy of the good file cut down to its first 340 bytes, and the same good file encrypted with the options ",
        { href: "/tools/protect-pdf", label: "Protect PDF" },
        " writes. Each one failed, and the error text was different. That text is the useful part. Retrying the same button does not change which failure you have.",
      ],
    },
    {
      type: "h2",
      text: "An empty file",
    },
    {
      type: "p",
      parts: [
        "A zero-byte file is what a failed download sometimes leaves in the downloads folder. The name ends in .pdf and the icon may still look like a document. PDF.js refused it with InvalidPDFException and the message \"The PDF file is empty, i.e. its size is zero bytes.\" pdf-lib refused it with \"No PDF header found\" at offset 0. There is nothing to repair. The bytes were never written. Download again, or export again from the program that created the file, and check that the new file's size is not 0 KB before you drag it into a tool.",
      ],
    },
    {
      type: "p",
      parts: [
        "QuickPDFKit cannot invent a document from an empty file. ",
        { href: "/tools/merge-pdf", label: "Merge PDF" },
        ", ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        ", and the page tools all start by parsing. If the parser stops, you do not get a partial PDF with a warning buried in a log. You get a failure on the page. Treat a 0 KB download as a transfer problem, not as a PDF problem.",
      ],
    },
    {
      type: "h2",
      text: "A file that is not a PDF",
    },
    {
      type: "p",
      parts: [
        "I saved the characters of a tiny HTML page, 59 bytes, and opened that buffer as if it were a PDF. PDF.js said \"Invalid PDF structure.\" pdf-lib said \"No PDF header found\" and reported the offset as 59, the end of the buffer. A real PDF starts with the characters %PDF-. HTML starts with < or with whitespace and then <. Renaming the file does not add that header. Mail clients and download pages sometimes do this when a server returns an error page and the browser still uses the filename from the link.",
      ],
    },
    {
      type: "p",
      parts: [
        "You can see this without a hex editor. Open the file in a plain text editor. If the first visible characters are <!doctype, <html, or {, it is not a PDF, whatever the extension says. Export or download again from a URL that returns the document. Do not run it through a converter in the hope that the converter will interpret the HTML. The converter is looking for a PDF header and will stop at the same point pdf-lib did.",
      ],
    },
    {
      type: "h2",
      text: "A download that was cut off",
    },
    {
      type: "p",
      parts: [
        "The good file was 850 bytes. I kept the first 40 percent, 340 bytes, and threw the rest away. That is a stand-in for a download that dies on a bad connection, or for a copy that was pasted into a message and truncated. PDF.js returned InvalidPDFException, \"Invalid PDF structure.\" pdf-lib got further, because the header was still there, and then failed while parsing an object: \"Failed to parse PDF document (line:34 col:276 offset=183): Failed to parse invalid PDF object.\" The offset is inside the file. The structure started and did not finish.",
      ],
    },
    {
      type: "p",
      parts: [
        "This is the case people try to \"fix\" by compressing or merging. Both of those tools call PDFDocument.load on the whole file first. On this sample, load throws. There is no smaller, healthier file on the other side of the error. Get a fresh copy from the sender. If you created it, export it again and compare the size with the broken copy. A truncated file is smaller than the original in a way that is not a successful compress. The 340-byte file was not a compressed 850-byte file. It was an unfinished one.",
      ],
    },
    {
      type: "h2",
      text: "A password",
    },
    {
      type: "p",
      parts: [
        "I encrypted the 850-byte file with pdf-lib-plus-encrypt, which is what Protect PDF imports. The call used the same options the page uses: the same string as user password and owner password, printing set to highResolution, and modifying, copying, annotating, filling forms, content accessibility, and document assembly set to false. The password in the test was sample-pass-2026. The encrypted file was 1,843 bytes. I then opened it without supplying that password.",
      ],
    },
    {
      type: "p",
      parts: [
        "PDF.js threw PasswordException: \"No password given.\" pdf-lib threw \"Input document to PDFDocument.load is encrypted\" and mentioned ignoreEncryption. The tools on this site do not ask you for a password and then decrypt. They load the file the way those calls did. A protected PDF will not merge, split, compress, or take a signature here until you open it in a viewer that accepts the password and save an unlocked copy you are allowed to edit. I did not test password cracking, and the site has no recovery. The password never reaches QuickPDFKit, which is also why a forgotten password stays forgotten.",
      ],
    },
    {
      type: "p",
      parts: [
        "If you set the password on this site, test the download in another viewer before you delete the unlocked original. The guide to ",
        { href: "/blog/checklist-share-a-pdf-securely", label: "sharing a PDF" },
        " is the list for how to send the password on a different channel. Protecting a file and then discovering that a tool here will not reopen it is the expected result, not a bug in the second tool.",
      ],
    },
    {
      type: "h2",
      text: "How to tell the cases apart",
    },
    {
      type: "ul",
      items: [
        [
          "Size is 0 bytes, or the file is missing: download or export again. PDF.js will say the file is empty.",
        ],
        [
          "A text editor shows HTML, JSON, or an error sentence at the top: the server did not send a PDF. The extension is irrelevant.",
        ],
        [
          "The file starts with %PDF- and is much smaller than the sender's copy, and the error mentions an invalid object or invalid structure: the download was cut. Ask for the file again.",
        ],
        [
          "A desktop viewer asks for a password, or PDF.js says no password was given: you need the password. Unlock a copy in a program that can, then bring that copy here if you still need to merge or split it.",
        ],
        [
          "The file opens in one viewer and not in another: compare page counts. A file can carry a rotation or a feature one reader skips. That is a different problem from a file that no parser will accept. The samples above were rejected by both libraries.",
        ],
      ],
    },
    {
      type: "h2",
      text: "What not to do next",
    },
    {
      type: "p",
      parts: [
        "Do not upload the broken file to a repair site if the document is sensitive. The failure is local and the contents, if any survived, are still in the bytes. Do not run ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        " hoping a rewrite will stitch a truncated xref table back together. The rewrite never starts. Do not rename a .html or .aspx download to .pdf. Do not keep clicking after the page has already reported that it could not read the file. Change the file, then try once.",
      ],
    },
    {
      type: "p",
      parts: [
        "A file that does open, but looks wrong, is the next article in line. Sideways scans are a rotation problem, described in ",
        { href: "/blog/clean-up-a-scanned-pdf", label: "cleaning up a scanned PDF" },
        ". Soft type after a photo was placed on a page is a resolution problem, described in ",
        { href: "/blog/blurry-text-after-images-to-pdf", label: "blurry text after images become a PDF" },
        ". A file that opens and is simply enormous is a size problem, not a parse problem. Those are all files the libraries accepted. The four samples in this guide are files they refused, with the messages above, on 15 December 2026.",
      ],
    },
  ],
};

export const whyLarge: BlogPost = {
  slug: "why-a-pdf-is-large",
  category: "explainers",
  title: "Why a PDF Is So Large, and What Actually Shrinks It",
  description:
    "A one-page letter shrank from 2,363 bytes to 1,579. A photo page of 7,563,284 bytes shrank by one byte. The difference is what the compressor touches.",
  published: "2026-12-15",
  image: "/img/blog/pdf-file-size.svg",
  imageAlt: "A small text page beside a much larger photo page",
  keywords: [
    "why is my PDF so large",
    "PDF file size",
    "compress PDF photos",
    "object streams",
  ],
  tools: [
    {
      href: "/tools/compress-pdf",
      label: "Compress PDF",
      description: "Copies pages into a new PDF and saves with object streams. It does not recompress images.",
    },
    {
      href: "/tools/jpg-to-pdf",
      label: "JPG to PDF",
      description: "Redraws each picture to PNG and embeds that PNG, which can make the PDF larger than the JPEGs.",
    },
    {
      href: "/tools/split-pdf-online",
      label: "Split PDF",
      description: "Use this when the size is the pictures and compressing will not move the number.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "People say a PDF is large as if the format itself were heavy. On 15 December 2026 I built two files with pdf-lib and ran them through the same save path ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        " uses: copy every page into a new document and save with object streams turned on. A one-page letter, 105 words, was 2,363 bytes before that pass and 1,579 bytes after it. A single page made from a 1,400 by 1,800 pixel noise image was 7,563,284 bytes before and 7,563,283 bytes after. One byte. The letter had structure to tighten. The photo page was already almost entirely the picture.",
      ],
    },
    {
      type: "h2",
      text: "What the letter was",
    },
    {
      type: "p",
      parts: [
        "The letter was five short paragraphs, 573 characters, set in Helvetica at 11 points on an A4 page. I saved it first without object streams, which is a loose way to write the same operators. That file was 2,363 bytes and its header was %PDF-1.7. The compress pass, which does not change the words or the font, wrote 1,579 bytes. That is 784 bytes removed, about a third of a file that was already tiny. I ran the same pass on the 1,579-byte result. The second output was 1,579 bytes again. A second click is not a stronger algorithm. It is the same rewrite of a file that is already rewritten.",
      ],
    },
    {
      type: "p",
      parts: [
        "I also built a longer text PDF, forty sections of the same kind of paragraph, six pages, 15,010 bytes without object streams. The compress pass produced 8,513 bytes. Text-heavy files are where this tool's saving shows up, and the saving is in how objects are packed, not in throwing away sentences. Search still finds the words, because the words are still text. If your large file is a report exported from a word processor and it is a few hundred kilobytes of real text, this is the pass that can help. Read both sizes on the page before you delete the original. The method is the same one described in ",
        { href: "/blog/compress-a-pdf-without-uploading-it", label: "compress a PDF without uploading it" },
        ".",
      ],
    },
    {
      type: "h2",
      text: "What the photo page was",
    },
    {
      type: "p",
      parts: [
        "The picture was random red, green, and blue values, 1,400 by 1,800 pixels, so it would not compress the way a flat screenshot does. As a PNG it was 8,750,493 bytes. As a JPEG at quality 85 it was 1,801,266 bytes. I then did what JPG to PDF does: draw the image on a canvas, export PNG, embed that PNG, and fit it on an A4 page with a 20-point margin. The canvas PNG was still 8,750,493 bytes. The PDF was 7,563,284 bytes. Fitting the image onto the page scaled how it is drawn. It did not throw away pixels. The embedded image was still 1,400 by 1,800, drawn 555 by 713.57 points, which is about 182 dots per inch across that width.",
      ],
    },
    {
      type: "p",
      parts: [
        "The compress pass on that PDF wrote 7,563,283 bytes. A variant that also cleared title, author, subject, keywords, producer, and creator, and saved with object streams, wrote 7,563,239 bytes. Forty-five bytes of metadata, on a 7.6 megabyte file, is not a result you can email if the limit is a few megabytes under the original. The photographs are the file. Object streams pack the scaffolding around them. They do not resample the samples.",
      ],
    },
    {
      type: "h2",
      text: "The JPEG trap when you build the PDF here",
    },
    {
      type: "p",
      parts: [
        "Phone photos are usually JPEG. ",
        { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
        " does not embed that JPEG. It draws the picture and embeds a PNG. I measured the same path on pictures of text, which is the case where PNG and JPEG disagree the most. A 1,240 by 1,754 image saved as JPEG at quality 85 was 527,451 bytes. After the canvas exported PNG and pdf-lib embedded it, the PDF was 994,810 bytes, and the PNG step alone was 1,533,990 bytes. A 2,480 by 3,508 image was 1,306,877 bytes as JPEG and 2,722,240 bytes as the PDF. Starting from PNG, those same two images produced smaller PDFs, 423,862 and 1,033,453 bytes, because the PNG of flat text was already efficient and the canvas did not have JPEG blocks to preserve.",
      ],
    },
    {
      type: "p",
      parts: [
        "So a folder of modest JPEGs can become a larger PDF on this site even before anyone talks about compression. That is a conversion choice, documented on the ",
        { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
        " page: the embed is PNG so the preview and the file match. It is not a promise that the PDF will be smaller than the camera roll. If the goal is a small attachment, export smaller images first, or send the JPEGs. Compressing the PDF afterwards will not undo the PNG.",
      ],
    },
    {
      type: "h2",
      text: "What actually changes the number",
    },
    {
      type: "ul",
      items: [
        [
          "Object streams, which is the compress tool: useful on text and on loose structure. On the letter, 2,363 bytes became 1,579. On the photo page, the change was one byte.",
        ],
        [
          "Fewer pixels in the images: this is the lever for scans and photos. The site does not do it. Resample in the camera app or the image editor, then build the PDF.",
        ],
        [
          "Fewer pages: ",
          { href: "/tools/remove-pdf-pages", label: "remove" },
          " the blank ones, or ",
          { href: "/tools/extract-pdf-pages", label: "extract" },
          " the pages the recipient needs. A page you do not send weighs nothing.",
        ],
        [
          "Splitting, which does not shrink the sum. An eight-page photo PDF is measured in ",
          { href: "/blog/split-a-pdf-to-fit-a-size-limit", label: "split a PDF to fit a size limit" },
          ". The parts add up to about the same total. They just fit through a cap one at a time.",
        ],
      ],
    },
    {
      type: "h2",
      text: "How to read the two numbers",
    },
    {
      type: "p",
      parts: [
        "Compress PDF shows the original size and the new size on the page after the download is built. Those are the numbers to trust, not a badge that says the file was optimized. On the letter, the honest report is 2,363 bytes in and 1,579 bytes out. On the photo page it is 7,563,284 in and 7,563,283 out. If your file lands in between, which most files do, the mix of text and images decides the result. A contract that is ten pages of text and one scanned signature page will shrink only in the text portion. The scan still weighs what it weighed.",
      ],
    },
    {
      type: "p",
      parts: [
        "Keep the original until you have opened the download. The letter's second pass is the reason to stop at one. 1,579 bytes went in and 1,579 bytes came out. Repeating the tool feels like progress and writes the same structure again. If the first pass did not move a photo-heavy file, a second pass will not discover a hidden slider. There is no quality control on this page, because the images are copied rather than re-encoded. The control you do have is upstream: fewer pixels, or fewer pages, before this button.",
      ],
    },
    {
      type: "h2",
      text: "A practical order",
    },
    {
      type: "p",
      parts: [
        "Open the file and look at one page. If you can select a sentence, you are in the letter's world, and ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        " is worth one pass. Write down both sizes. If the new file is not smaller, keep the original. If the page is a photograph and you cannot select text, assume the compress pass will disappoint, because that is what the 7,563,284-byte sample did. Make a smaller image, or send fewer pages.",
      ],
    },
    {
      type: "p",
      parts: [
        "Do not stack tools in the hope that the order creates a discount. Merging five large scans produces a file about as large as the sum. Compressing each scan first, on this implementation, does not resample them, so the merge of the \"compressed\" scans is still about the sum. One compress of a text packet is enough. A second pass, on the letter, changed nothing. The ",
        { href: "/blog/how-to-merge-pdfs-in-your-browser", label: "merge guide" },
        " covers order. Size is a separate question, and the page will show you the number. Believe the number.",
      ],
    },
  ],
};

export const pdfVsDocx: BlogPost = {
  slug: "pdf-vs-docx-when-sending",
  category: "comparisons",
  title: "PDF or DOCX When You Send a Document",
  description:
    "The same 105-word letter was 2,363 bytes as a PDF and 7,952 bytes as a DOCX. Size is the small part of the choice. What the recipient can change is the large part.",
  published: "2026-12-15",
  image: "/img/blog/pdf-vs-docx.svg",
  imageAlt: "A PDF page beside a Word document with an edit cursor",
  keywords: [
    "PDF vs DOCX",
    "send PDF or Word",
    "when to send a PDF",
    "DOCX attachment",
  ],
  tools: [
    {
      href: "/tools/word-to-pdf",
      label: "Word to PDF",
      description: "Makes a JPEG snapshot of an HTML preview. The result is not Word's own export.",
    },
    {
      href: "/tools/convert-pdf-to-word",
      label: "PDF to Word",
      description: "Extracts the text layer into a DOCX. Columns, images, and scans are not rebuilt.",
    },
    {
      href: "/blog/pdf-vs-word-when-to-convert",
      label: "PDF vs Word: when to convert",
      description: "The earlier guide on converting. This one is about which file to attach.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "I wrote one letter twice. Five paragraphs, 105 words, 573 characters, the same sentences in both files. The PDF, Helvetica at 11 points on one A4 page, saved by pdf-lib without object streams, was 2,363 bytes. The DOCX, the same paragraphs packed by the docx library, was 7,952 bytes. The PDF was smaller. That does not mean the PDF was the right attachment. The two files invite different things from the person who opens them, and the converters on this site do not turn one into a faithful copy of the other.",
      ],
    },
    {
      type: "h2",
      text: "What I actually compared",
    },
    {
      type: "p",
      parts: [
        "The letter applied for an operations role, named three kinds of document, and gave a start date. It had no images, no table, no header, and no comment thread. The PDF was one page. The DOCX was one section of five paragraphs in a default document, which is why 7,952 bytes is mostly the Office Open XML package and not the prose. A designed report with photos would not keep this ratio. I am not claiming PDF is always smaller. I am saying that for this plain letter, on this day, the PDF was 2,363 bytes and the DOCX was 7,952, and the interesting difference was not the 5,589 bytes.",
      ],
    },
    {
      type: "p",
      parts: [
        "A recipient who opens the DOCX is in an editor. They can change a date, accept a sentence, and save over your wording without it looking like a comment. A recipient who opens the PDF gets the line breaks you saved. They may copy text. They are not handed a stylesheet and a cursor in the middle of the paragraph. If the letter is still a draft and you want the edits, send the DOCX and keep your own copy. If the letter is the version you are willing to stand behind, send the PDF and keep the DOCX as the source in case you write a second version tomorrow.",
      ],
    },
    {
      type: "h2",
      text: "When the PDF is the file to attach",
    },
    {
      type: "p",
      parts: [
        "Send a PDF when the page has to look the same on their machine as on yours: a quote, a signed form, a one-page letter, a packet of scans. They may not have Word. A PDF opens in the browser and in Preview. The 2,363-byte letter is a trivial attachment anywhere. A scan packet is not, and ",
        { href: "/blog/why-a-pdf-is-large", label: "why a PDF is large" },
        " is the size story. The format choice and the size choice are separate. A huge PDF can still be the right format and the wrong attachment.",
      ],
    },
    {
      type: "p",
      parts: [
        "Send a PDF when you do not want silent edits. A DOCX called Final.docx is an invitation. People duplicate it, turn on track changes or do not, and you receive three competing files. A PDF does not prevent a determined edit. It does mean a casual open-and-type does not happen inside Word's editing surface. If you also need a password, add it after the pages are final, with ",
        { href: "/tools/protect-pdf", label: "Protect PDF" },
        ", and send the password separately. The password is not a reason to start in DOCX.",
      ],
    },
    {
      type: "h2",
      text: "When the DOCX is the file to attach",
    },
    {
      type: "p",
      parts: [
        "Send DOCX while the sentences are the work: a policy someone will rewrite, a letter you asked a colleague to sharpen, a template with placeholders. Comments and tracked changes live there. A PDF of a draft feels finished and is harder to mark up honestly. The extra 5,589 bytes on this letter are irrelevant next to a review cycle.",
      ],
    },
    {
      type: "p",
      parts: [
        "Send DOCX when the recipient must reuse the text in their own document and the PDF you have is a scan. ",
        { href: "/tools/convert-pdf-to-word", label: "PDF to Word" },
        " on this site only helps if the PDF already has a text layer. It joins text items into paragraphs. It does not rebuild columns or place the images. A photo of a letter converts to an empty or useless document. In that case the honest attachment is the scan as a PDF, plus a typed DOCX you write yourself if they need editable words. Do not send a converted file you have not read.",
      ],
    },
    {
      type: "h2",
      text: "What this site's converters will not preserve",
    },
    {
      type: "p",
      parts: [
        { href: "/tools/word-to-pdf", label: "Word to PDF" },
        " reads a .docx with Mammoth, shows HTML, and then draws that preview into the PDF as JPEG slices. Selectable text, Word's page breaks, headers, and comments are not the point of that file. It is a picture of a simplified preview. For the letter I measured, I did not use that path. I drew the text with pdf-lib, so the 2,363-byte file has real text. If you use the Word to PDF page for a contract, open the download and try to select a sentence. If you cannot, you sent a picture. The ",
        { href: "/blog/pdf-vs-word-when-to-convert", label: "conversion guide" },
        " goes further on that loss. Use Word or LibreOffice's own export when the text layer matters.",
      ],
    },
    {
      type: "p",
      parts: [
        "Going the other way has the matching limit. A brochure that is mostly positioned frames will come out of PDF to Word as a stream of text in an order that may not match the columns. Check names, dates, and totals against the PDF before you send the DOCX as if it were the document. The PDF remains the record of the layout. The DOCX is a text extract.",
      ],
    },
    {
      type: "h2",
      text: "Names, and sending both",
    },
    {
      type: "p",
      parts: [
        "If you do send both, the filenames have to say which is which. Letter.pdf at 2,363 bytes and Letter.docx at 7,952 bytes, with those exact sizes only for this sample, are easy to tell apart in a folder listing. Letter-final.pdf and Letter-final.docx are not, once someone sorts by name. Put the role in the name: 2026-12-application.pdf for the copy to read, and 2026-12-application.docx only if you want edits. Say in the message which file is the one you stand behind. Otherwise the editable file becomes the one that gets forwarded, and the PDF you checked becomes a spare.",
      ],
    },
    {
      type: "p",
      parts: [
        "A shared drive changes the risk, not the format. A DOCX on a drive with editing rights will be edited. A PDF on the same drive will be replaced by someone uploading a new version, which is visible as a new file rather than a quiet change inside a paragraph. Neither format records your intent. The message does. For a packet that also has scans, keep the scans as PDF pages and do not paste them into the DOCX unless the recipient must move them. The image tools on this site make the PDF. Word remains the place for the sentences that are still moving.",
      ],
    },
    {
      type: "h2",
      text: "A sending rule that survived the byte count",
    },
    {
      type: "ol",
      items: [
        [
          "Still negotiating sentences: DOCX to the people who will edit, and keep a PDF only if someone needs to read a frozen copy in parallel.",
        ],
        [
          "Done, and the look of the page is the point: PDF. Keep the DOCX at home if you might issue a revision.",
        ],
        [
          "The only file you have is a scan: PDF. Do not convert it to DOCX to make it feel editable. It is not.",
        ],
        [
          "You need both: send the PDF as the copy to read, and the DOCX as the copy to edit, and say which is which in the message. Two attachments with the same name and different extensions are how the wrong one gets filed.",
        ],
        [
          "The PDF is large because of images: that is not a reason to switch to DOCX. A DOCX full of the same images is also large. Shrink the images, or split the PDF. Format shopping will not resample a photo.",
        ],
      ],
    },
    {
      type: "p",
      parts: [
        "The 105-word letter did not need a converter at all. It needed a decision. The PDF was the smaller, less editable file. The DOCX was the file a hiring manager could retype less and edit more. Pick from that, then build the file in the program that still has the source. The browser tools are for when you are stuck with the file you were sent, and they are honest about being lossy. Read the download either way. A 2,363-byte PDF that says the wrong date is worse than a 7,952-byte DOCX that says the right one.",
      ],
    },
  ],
};

export const phoneMerge: BlogPost = {
  slug: "merge-scanned-pages-on-a-phone",
  category: "how-to",
  title: "How to Merge Scanned Pages in the Right Order on a Phone",
  description:
    "JPG to PDF has up and down buttons. Merge PDF reorders by dragging, which is a poor control on a phone. A four-page test followed the list order exactly, and the merged file was 47,407 bytes.",
  published: "2026-12-15",
  image: "/img/blog/merge-scans-phone.svg",
  imageAlt: "Four phone scans stacked into one document in a chosen order",
  keywords: [
    "merge scanned PDF on phone",
    "reorder PDF pages mobile",
    "JPG to PDF page order",
    "scan pages in order",
  ],
  tools: [
    {
      href: "/tools/jpg-to-pdf",
      label: "JPG to PDF",
      description: "One photo per page, with up and down buttons, which is the control that works on a phone.",
    },
    {
      href: "/tools/merge-pdf",
      label: "Merge PDF",
      description: "Copies PDF pages in the list order. Reordering is drag-and-drop, with no up button.",
    },
    {
      href: "/tools/rotate-pdf",
      label: "Rotate PDF",
      description: "Turn a sideways page after the packet exists, 90 degrees at a time.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "Phone scans arrive as a camera roll, not as a document. The usual mistake is to add them in the order the picker offered and discover, after sending, that the signature page is in the middle. I built four one-page PDFs labeled Cover, Page 2, Page 3, and Signature, merged them with the same pdf-lib copyPages path ",
        { href: "/tools/merge-pdf", label: "Merge PDF" },
        " uses, and read the text back with PDF.js. The page order in the file was the order of the inputs. Nothing sorted itself. On a phone, the practical question is which control you trust to set that order.",
      ],
    },
    {
      type: "h2",
      text: "What the test files did",
    },
    {
      type: "p",
      parts: [
        "Each source was a white page with a label, made through the image-to-PDF fit and then a line of Helvetica so PDF.js had text to read. Cover was 11,464 bytes, Page 2 was 12,188, Page 3 was 12,399, and Signature was 13,343. The sum was 49,394 bytes. I merged them in the wrong order, Cover then Page 3 then Page 2 then Signature. PDF.js read the pages back as \"Cover\", \"Page 3\", \"Page 2\", \"Signature\". I merged the same four bytes again as Cover, Page 2, Page 3, Signature, and the text came back in that order. Both merged files were 47,407 bytes and four pages. The merge was 1,987 bytes smaller than the sum of the four files, which is packaging, not compression of the pictures. Order did not change the size. Order was the whole result.",
      ],
    },
    {
      type: "p",
      parts: [
        "I did not run this on a physical phone. The copy is the same operation the merge page runs in the browser, and the order result does not depend on the screen size. What does depend on the phone is the gesture the page asks for. Merge PDF's list is draggable. There is no up button and no down button on that page. Mobile browsers are inconsistent about HTML drag on a touch screen. I would not plan on dragging rows with a thumb. ",
        { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
        " is the page that has up and down buttons, one per picture, and that is the page to use while the scans are still photos.",
      ],
    },
    {
      type: "h2",
      text: "Put the photos in order before they are PDFs",
    },
    {
      type: "ol",
      items: [
        [
          "Photograph the pages in reading order if you can. The camera roll is still not a promise. Open the newest photos and look.",
        ],
        [
          "On the phone, open ",
          { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
          ". Add the photos. Each row has an up arrow and a down arrow. Move the cover to the top and the signature to the bottom. Rotate any picture that is sideways with the rotate control on that row. That rotation happens before the picture is placed. It is easier than rotating a PDF page later.",
        ],
        [
          "Leave the page size on A4 unless you know you are printing on Letter. The image is fitted inside a margin. It is not cropped. A thumb in the frame stays in the frame. Crop the photo in the camera roll first if the desk should not be part of the page.",
        ],
        [
          "Download one PDF. Open it on the phone and swipe from the first page to the last. You want Cover, the middle pages, then the signature, matching the labels in the test: the file will not rename your photos, but the order of the rows is the order of the pages.",
        ],
      ],
    },
    {
      type: "p",
      parts: [
        "That single PDF is the packet. You do not need Merge PDF if every page started as a photo in one list. Merging is for when some of the pages are already PDFs, such as a form you were sent plus the photos you just took.",
      ],
    },
    {
      type: "h2",
      text: "When you already have separate PDFs",
    },
    {
      type: "p",
      parts: [
        "Open ",
        { href: "/tools/merge-pdf", label: "Merge PDF" },
        " and add the files in the order a reader should see them. The list starts as the order you added them. On a phone, spend the effort on that first selection. If the picker lets you select several files, do not assume it preserves the order you tapped. After they appear, read the filenames from top to bottom. If a row is wrong and drag does nothing under your thumb, remove the files and add them again one at a time, in order. That is clumsy. It matches the control the page actually has.",
      ],
    },
    {
      type: "p",
      parts: [
        "Page ranges still work if you are willing to type. A range on one file keeps only those pages. The phone keyboard makes a range like 1-3,5 easy to mistype. If the scan PDFs are already one page each, leave the ranges blank. Name the download. merged-document.pdf is how you attach the wrong packet later. Something like 2026-12-lease-scans.pdf is enough.",
      ],
    },
    {
      type: "h2",
      text: "Check the joins, then fix rotation",
    },
    {
      type: "p",
      parts: [
        "Open the download in the phone's viewer, not only in the tool. Count the pages. In the test, four inputs produced four pages. If you had three photos and one two-page form, you want five pages, not four. Read the first page, the page where the photos meet the form, and the last page. The failure mode in the test was Page 3 sitting where Page 2 belonged. It still looked like a complete document. Completeness is not order.",
      ],
    },
    {
      type: "p",
      parts: [
        "If a page is sideways, do not rebuild the packet yet. Open the merged file in ",
        { href: "/tools/rotate-pdf", label: "Rotate PDF" },
        " and turn that page by 90 degrees. Leave apply-to-all off unless every page is off by the same turn. Download and look again. Rotation does not reorder. Reordering does not rotate. They are two passes, and each pass is a new file. Feed the next tool the download you just checked, and keep the photos until the recipient can read the packet.",
      ],
    },
    {
      type: "h2",
      text: "What the buttons in the page actually are",
    },
    {
      type: "p",
      parts: [
        "JPG to PDF keeps a rotation angle per picture and moves a row with moveImage, wired to the up and down arrows. Those are clicks, so they work without a drag gesture. Merge PDF sets draggable on each row and reorders in drag start, drag over, and drag end. I read that in the page source. I did not confirm it with a thumb on a particular phone, and I am not going to claim a model of iPhone handles HTML drag. If the rows will not move, the reliable path on a small screen is the arrow buttons on the photo page, or adding PDFs one at a time so the list is born in the right order.",
      ],
    },
    {
      type: "p",
      parts: [
        "The labels in the test were drawn as real text so PDF.js could read them back. Your scans will not have those labels. The order check is visual: the cover photo is page 1, the signature photo is last. Filename order is only a hint. Two photos both exported as IMG_2043.jpg and IMG_2044.jpg are often chronological, and a screenshot named Screenshot is not. Look at the thumbnail on the row before you trust the sort the picker gave you. The merge result will copy that list and will not sort by filename afterwards. The test proved the copy, not a sort.",
      ],
    },
    {
      type: "h2",
      text: "Size, and what this will not fix",
    },
    {
      type: "p",
      parts: [
        "The test files were line art, so 47,407 bytes was small. Phone photos are not. JPG to PDF embeds a PNG of the canvas, and a batch of camera photos can produce a PDF that a mail app refuses. Merging does not shrink that. The four-file merge was slightly smaller than the sum, not smaller in any way that would satisfy a 10 megabyte cap. If the mail app rejects the download, the next step is fewer photos, smaller photos, or a split, not another merge. ",
        { href: "/blog/why-a-pdf-is-large", label: "Why a PDF is large" },
        " has the measured photo page. ",
        { href: "/blog/split-a-pdf-to-fit-a-size-limit", label: "Splitting for a size limit" },
        " has the part sizes.",
      ],
    },
    {
      type: "p",
      parts: [
        "The buttons will not invent a missing page. If the signature photo never made it into the list, the PDF will not contain it, and the page count will be short. Look at the thumbnails before you download. On a phone, that look is the whole quality check you are likely to do. Do it before you send, while you can still move a row up.",
      ],
    },
  ],
};
