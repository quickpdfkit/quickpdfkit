import type { BlogPost } from "@/config/blogPosts";

export const fillAndSign: BlogPost = {
  slug: "fill-and-sign-a-pdf-without-printing",
  category: "how-to",
  title: "How to Fill and Sign a PDF Form Without Printing It",
  description:
    "Drawing a signature on a test form left the full_name field empty. Typing with pdf-lib stored \"Haitham Maj\" in the field, and PDF.js still did not read that value back from the page text.",
  published: "2026-12-15",
  image: "/img/blog/fill-sign-pdf.svg",
  imageAlt: "A form with a name line and a drawn signature",
  keywords: [
    "fill PDF form without printing",
    "sign PDF form online",
    "PDF form field vs signature image",
    "type on a PDF",
  ],
  tools: [
    {
      href: "/tools/sign-pdf",
      label: "Sign PDF",
      description: "Draws, types, or places an image on the page. It does not set AcroForm field values.",
    },
    {
      href: "/tools/add-text-to-pdf",
      label: "Add text to PDF",
      description: "Stamps a line of text at an X,Y point measured from the bottom left. It does not fill a form field.",
    },
    {
      href: "/tools/edit-pdf",
      label: "Edit PDF",
      description: "Places text and pen marks on the rendered page when guessing coordinates is the wrong job.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "Printing a form, signing it, and scanning it back is how a one-page PDF becomes a photograph of itself. You can often avoid that. You cannot avoid it by treating every PDF as a form. I made a one-page A4 PDF with pdf-lib, drew the words Name and Signature, and added a real text field named full_name. The empty file was 1,778 bytes. I then did the two things people mix up: I drew a signature image on the page without touching the field, and, separately, I set the field's value to Haitham Maj. Those are different files. ",
        { href: "/tools/sign-pdf", label: "Sign PDF" },
        " on this site only does the first one.",
      ],
    },
    {
      type: "h2",
      text: "What the signature image changed",
    },
    {
      type: "p",
      parts: [
        "I loaded the 1,778-byte form and embedded a 320 by 80 PNG of a scribbled line, then drew it at 180 by 45 points near the signature label. That is the operation Sign PDF performs when you draw on the pad and place the mark. The new file was 4,321 bytes. I loaded it again and read full_name. The value was an empty string. The picture of a signature did not type a name, did not check a box, and did not count as filling the form. A reader looking at the page would see ink. A program reading the field would see that nobody had filled it.",
      ],
    },
    {
      type: "p",
      parts: [
        "That is enough for a form that only wants a mark on a line, the way a paper form wants a pen. It is not enough for a form that copies field values into another system. If the instructions say the fields must be completed, a drawing on top does not complete them. Keep the unsigned file. You may need a different kind of signature later, and this mark is not a certificate. Nothing in the test produced a validation tick.",
      ],
    },
    {
      type: "h2",
      text: "What typing into the field changed",
    },
    {
      type: "p",
      parts: [
        "On a second copy of the same 1,778-byte file I called setText(\"Haitham Maj\") on full_name and saved. The file was 2,180 bytes. Loading it back, getText() returned Haitham Maj. So the value was stored. I then asked PDF.js for the page's text. It returned \"Name Signature\" and did not include Haitham Maj. The field value and the text you can select are not the same thing. I did not render the page to pixels, so I am not claiming the name was invisible in every viewer. I am claiming that a text extraction of that file, with PDF.js, did not see the name, and that the sign tool never stored it in the first place.",
      ],
    },
    {
      type: "p",
      parts: [
        "QuickPDFKit has no form-filling page. There is no list of fields, no tab order, and no button that writes into full_name. If you need the value inside the field, use a viewer that edits forms: Preview on a Mac, a current Firefox, or Acrobat. Type there, save, and then, if you still want a drawn mark, bring that saved file to Sign PDF. Do the field first. A mark placed first is just another image you have to avoid covering when you type.",
      ],
    },
    {
      type: "h2",
      text: "When the PDF is not a form",
    },
    {
      type: "p",
      parts: [
        "A lot of \"forms\" are flat PDFs. The lines are drawings. There is no full_name field to set. Clicking the line does nothing, in any viewer. In that case you are placing text on top of a picture of a form. ",
        { href: "/tools/add-text-to-pdf", label: "Add text to PDF" },
        " does that with coordinates. The origin is the bottom left of the page. A letter-size page is about 612 by 792 points. Y increases upward. A value that looks too low needs a larger Y, not a second copy of the same string. Each item is one line. A street address is several items, stepped down by roughly the font size. Long lines do not wrap.",
      ],
    },
    {
      type: "p",
      parts: [
        "If coordinates are how you miss the line, use ",
        { href: "/tools/edit-pdf", label: "Edit PDF" },
        " instead. It renders the page and lets you place text where you are looking. That text is also a mark on top. It does not delete the printed line under it, and it does not become a form field. Zoom out before you save. A name that looked centered while zoomed in can sit on the line below. The download is a new file. The original stays where you opened it.",
      ],
    },
    {
      type: "h2",
      text: "A sequence that stays digital",
    },
    {
      type: "ol",
      items: [
        [
          "Open the PDF in a normal viewer and try to click a line. If a cursor appears in a field, fill the fields there and save. Bring that file back only if you still need a drawn signature.",
        ],
        [
          "If nothing is clickable, decide whether you need typed words, a signature image, or both. Typed words go through Add text or Edit PDF. The signature image goes through Sign PDF. Do the words first, then the mark, so you can see the line you are aiming at.",
        ],
        [
          "Place the mark on the signature line, not across the paragraph. In the test the image was 180 by 45 points. A mark that covers the legal sentence is not a signature. It is damage. Resize it on the page.",
        ],
        [
          "Open the download. Read the name you added and look at the mark. If you used Add text, confirm the words are on the page and not off the right edge. If the form was a real form, confirm in a form-aware viewer that the fields still hold what you typed. The signature image will not have filled them.",
        ],
        [
          "Do not print to \"flatten\" it unless someone has demanded paper. A print-and-scan throws away the text layer and the field values and gives you a photo. That is the opposite of the goal, and it is how files get blurry. See ",
          { href: "/blog/blurry-text-after-images-to-pdf", label: "blurry text after images become a PDF" },
          ".",
        ],
      ],
    },
    {
      type: "h2",
      text: "The three file sizes, side by side",
    },
    {
      type: "p",
      parts: [
        "The empty form was 1,778 bytes. The copy with Haitham Maj stored in full_name was 2,180 bytes, 402 bytes more, which is the value and the field bookkeeping rather than a scanned page. The copy with only the signature image was 4,321 bytes, and the field was still empty. If you do both in real life, type first in a form viewer, save, then place the image, you should expect a file larger than 2,180 bytes because the PNG of the mark has to live somewhere. I did not produce that combined file in the test. I kept the operations apart so each result was readable on its own.",
      ],
    },
    {
      type: "p",
      parts: [
        "A second signature on another page is another image, not another field, when you use Sign PDF. The page stores a mark against the page you placed it on. Move to the next page in the tool and place again before you save, or you will download a file that only has the first mark. Add the date as text in the same session. A form that asks for initials on every page is tedious here, and a flat initial on each page is still not a certificate. If that tedium is the point where you want to print, you are usually looking at a form that should have been fields. Filling it in a viewer that understands fields is still faster than printing, and it leaves the values where a later reader can find them.",
      ],
    },
    {
      type: "h2",
      text: "What this signature is not",
    },
    {
      type: "p",
      parts: [
        "The 4,321-byte file would not show as a verified digital signature. There is no certificate in that test, and Sign PDF does not add one. A counterparty who requires a cryptographic signature needs a signing service that issues one. Drawing a mark and then ",
        { href: "/tools/protect-pdf", label: "password-protecting" },
        " the download locks the casual open. It does not promote the scribble into an identity check. Password protection also means the tools here will not reopen the file, which matters if you sign too early and then need to fix a name. Sign the finished pages.",
      ],
    },
    {
      type: "p",
      parts: [
        "Dates are the field people forget. If the form has a date field, fill it in the form viewer. If it is only a line, add the date as its own text item next to the signature, in the same pass, so you do not send a second file later. The ",
        { href: "/blog/checklist-share-a-pdf-securely", label: "sharing checklist" },
        " is the list to run after the pages look right: the right file, no extra pages, and the password on a different channel if you added one. None of that requires a printer.",
      ],
    },
  ],
};

export const pdfA: BlogPost = {
  slug: "what-is-pdf-a",
  category: "explainers",
  title: "What PDF/A Is, and When You Need It",
  description:
    "A one-page file from pdf-lib started with %PDF-1.7 and contained no pdfaid marker, no output intent, and no XMP packet. Files this site writes are not PDF/A.",
  published: "2026-12-15",
  image: "/img/blog/pdf-a.svg",
  imageAlt: "A PDF page stamped with an archive label",
  keywords: [
    "what is PDF/A",
    "PDF/A vs PDF",
    "does QuickPDFKit make PDF/A",
    "PDF/A archive",
  ],
  tools: [
    {
      href: "/tools/word-to-pdf",
      label: "Word to PDF",
      description: "Produces a picture of a preview, not an archival PDF/A with embedded fonts and an output intent.",
    },
    {
      href: "/tools/protect-pdf",
      label: "Protect PDF",
      description: "Encryption is something PDF/A forbids. A password and an archive file are different requests.",
    },
    {
      href: "/tools/jpg-to-pdf",
      label: "JPG to PDF",
      description: "Embeds images on pages. That can be a normal PDF. It is not a PDF/A conversion.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "PDF/A is a set of ISO rules for PDFs that are meant to be readable years from now, without depending on the fonts, color settings, or features of the computer that made them. A normal PDF is allowed to refer to a font it does not contain, to be encrypted, to run JavaScript, and to leave color up to the viewer. PDF/A tightens those permissions so an archive can open the file later and see the same page. People meet the request on a records portal, a journal submission, or a sentence in a tender that says \"PDF/A\" and assumes you know which part. The tools on QuickPDFKit do not produce that file. I checked, instead of assuming.",
      ],
    },
    {
      type: "h2",
      text: "What I looked for in the bytes",
    },
    {
      type: "p",
      parts: [
        "I created a one-page PDF with pdf-lib, drew the words \"Open me\" in Helvetica, and saved it. The file was 850 bytes. The first eight characters were %PDF-1.7. I searched the bytes for pdfaid, for OutputIntent, for an XMP packet marker, and for the text pdf/a. None of those strings were present. A PDF/A file identifies itself. Part of that identification is an XMP metadata packet with a pdfaid part and conformance, and a PDF/A file that uses color in the way the standard cares about carries an output intent. This file had the ordinary PDF 1.7 header and none of those markers.",
      ],
    },
    {
      type: "p",
      parts: [
        "I did not run veraPDF or Acrobat's preflight. A missing marker is enough to say the file is not claiming to be PDF/A. It is not a full conformance test, and I am not reporting a clause-by-clause pass or fail. The practical result is simpler. If a form tells you to upload PDF/A, a download from ",
        { href: "/tools/merge-pdf", label: "Merge" },
        ", ",
        { href: "/tools/compress-pdf", label: "Compress" },
        ", ",
        { href: "/tools/word-to-pdf", label: "Word to PDF" },
        ", or ",
        { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
        " is the wrong file to upload, because those paths are pdf-lib or a JPEG snapshot of a preview. They do not write the identification this 850-byte file also lacked.",
      ],
    },
    {
      type: "h2",
      text: "What the standard is trying to freeze",
    },
    {
      type: "p",
      parts: [
        "The parts you will see named are PDF/A-1, PDF/A-2, and PDF/A-3, and a conformance letter such as a or b. A-1 is the older set, based on PDF 1.4. A-2 is based on PDF 1.7 and allows some things A-1 did not, including JPEG 2000 and transparency in the ways that part specifies. A-3 allows you to embed other files, for example an XML invoice, which is why some e-invoicing setups say PDF/A-3. The letter is about how strictly visual appearance is tied down. You do not need to memorize the matrix. You need to read the sentence in the instructions, because \"PDF/A\" with no part is incomplete, and sending A-1 when they asked for A-3 with an embedded XML file will fail their check even if your pages look perfect.",
      ],
    },
    {
      type: "p",
      parts: [
        "Across those parts, a few bans show up often enough to plan around. Fonts used on the page have to be embedded, so the archive is not hoping your machine's Helvetica matches theirs. Encryption is out. A password-protected PDF is not a PDF/A file. JavaScript is out. The file should not depend on external content. Audio and video are the wrong payload. Those are the reasons a portal's checker rejects a perfectly readable PDF that you opened without trouble on your laptop. Readable today is not the same claim as PDF/A.",
      ],
    },
    {
      type: "h2",
      text: "When you need it, and when you do not",
    },
    {
      type: "p",
      parts: [
        "You need PDF/A when the recipient's instructions name it. Archives, some courts, some university repositories, and some invoice networks do. I am not listing a specific agency's rule here, because I did not re-read a statute for this article. Read the page that will receive the file. If it names a part and a conformance level, that is the target. If it says \"PDF\" and nothing else, a normal PDF is what they asked for, and converting to PDF/A is extra work that can also flatten things you wanted, such as a form that still has to be filled.",
      ],
    },
    {
      type: "p",
      parts: [
        "You do not need PDF/A to email a letter, to merge three invoices for your own records, or to put phone photos on pages. Those jobs want a file the other person can open. The 850-byte sample opens. It is not an archival package. Encrypting it with ",
        { href: "/tools/protect-pdf", label: "Protect PDF" },
        " moves it further from PDF/A, not closer, because encryption is one of the things the archive profile does not allow. A watermark, a page number, and a drawn signature are ordinary PDF content. They do not add the missing output intent.",
      ],
    },
    {
      type: "h2",
      text: "How to make one if the portal insists",
    },
    {
      type: "p",
      parts: [
        "Use a program that has a PDF/A export and that you can check. Word, LibreOffice, and Acrobat all have routes that claim a PDF/A part. After you export, open the file's properties or run the validator the portal names. Look for the PDF/A identification. If the checker returns errors about fonts or layers, fix those in the source and export again. Do not merge that file afterwards on this site and assume the result is still PDF/A. Copying pages into a new pdf-lib document is how the 850-byte file was born, and that file did not identify itself as PDF/A. A merge of a good PDF/A and a phone scan is a new PDF with a new set of objects.",
      ],
    },
    {
      type: "p",
      parts: [
        "Word to PDF on QuickPDFKit is the wrong shortcut. It turns an HTML preview into JPEG images on pages. Even if a later tool stamped the letters PDF/A into the metadata, the page would still be a picture, and I am not stamping those letters. A picture of a letter can be readable and still fail a profile that expected embedded text and a declared color intent. If you need both a quick snapshot for a colleague and a PDF/A for a portal, they are two exports. Send each to the person who asked for it.",
      ],
    },
    {
      type: "h2",
      text: "A short test you can do without a validator",
    },
    {
      type: "ul",
      items: [
        [
          "Open the file in a text editor or a hex view and look at the start. %PDF-1.4 or %PDF-1.7 tells you the PDF version. It does not tell you the file is PDF/A. The sample was %PDF-1.7 and was not PDF/A.",
        ],
        [
          "Search the file for pdfaid. Absence means it is not identifying itself. Presence means it claims a part. A claim is still not a guarantee it would pass veraPDF. I did not run that.",
        ],
        [
          "If the portal rejects the upload, read the error. Font not embedded, encryption, and missing output intent are the usual family. Fix the named item in a desktop export. Running the file through Compress PDF will not embed a font that was never there, and on a photo-heavy file it barely changes the size. See ",
          { href: "/blog/why-a-pdf-is-large", label: "why a PDF is large" },
          ".",
        ],
      ],
    },
    {
      type: "p",
      parts: [
        "PDF/A is a constraint you accept because someone will store the file, not a quality badge for everyday mail. For everyday mail, a normal PDF that opens, with the pages you meant, is the job. The tools here do that job in the browser. They do not do the archive job. If the instructions name PDF/A, leave this site for the export and come back only for a task the instructions did not forbid, such as reading the page count before you upload. ",
        { href: "/blog/why-a-pdf-wont-open", label: "Why a PDF won't open" },
        " is the other failure mode: a file that is not even a readable PDF, archival or otherwise.",
      ],
    },
  ],
};

export const blurryText: BlogPost = {
  slug: "blurry-text-after-images-to-pdf",
  category: "troubleshooting",
  title: "Fixing Blurry Text After You Turn Images into a PDF",
  description:
    "The same sentence fitted to a 555-point-wide A4 frame was 65 DPI from a 500-pixel image and 322 DPI from a 2,480-pixel image. The converter does not add pixels.",
  published: "2026-12-15",
  image: "/img/blog/blurry-text.svg",
  imageAlt: "A sharp line of text beside a soft enlarged line",
  keywords: [
    "blurry text image to PDF",
    "PDF text looks fuzzy",
    "image to PDF resolution",
    "JPEG to PDF blurry",
  ],
  tools: [
    {
      href: "/tools/jpg-to-pdf",
      label: "JPG to PDF",
      description: "Fits each image on the page with a 20-point margin and embeds a PNG of the canvas.",
    },
    {
      href: "/tools/image-to-pdf-converter",
      label: "Image to PDF",
      description: "The same fit for screenshots and other images the browser can draw.",
    },
    {
      href: "/tools/pdf-to-jpg",
      label: "PDF to JPG",
      description: "Renders pages back to images. A second trip through pixels will not invent sharpness.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "Blurry text in a PDF made from images is almost always the image, not the PDF wrapper. ",
        { href: "/tools/jpg-to-pdf", label: "JPG to PDF" },
        " and ",
        { href: "/tools/image-to-pdf-converter", label: "Image to PDF" },
        " take the pixels you give them, draw them, embed a PNG, and scale that picture so it fits on the page. They do not redraw the letters as text, and they do not upsample in a way that creates detail. I ran that fit math, and the canvas-to-PNG embed, on three pictures of the same invoice line at three sizes. The soft one and the sharp one took the same path. The pixel counts were different.",
      ],
    },
    {
      type: "h2",
      text: "The three files",
    },
    {
      type: "p",
      parts: [
        "Each image was a white canvas with black lines of \"Invoice 1842  Total AUD 240.00  Due 15 December 2026  Account 039184\". The small one was 500 by 707 pixels with an 11 pixel font, 43 lines, 21,836 bytes as PNG. The middle one was 1,240 by 1,754 pixels, 22 pixel font, 53 lines, 646,176 bytes as PNG. The large one was 2,480 by 3,508 pixels, 42 pixel font, 56 lines, 1,521,617 bytes as PNG. I embedded each the way the tool does and placed it on an A4 page, 595 by 842 points, with the tool's 20-point margin.",
      ],
    },
    {
      type: "p",
      parts: [
        "All three were wider than the frame in the same way, so each was drawn 555 points wide. The small image's drawn height was 784.77 points. The other two were 785.06. Dots per inch, using the image width divided by the drawn width in inches, were 64.86, 160.86, and 321.73. Sixty-five DPI stretched across a page is soft type. You can see the steps in the strokes. One hundred and sixty is a screen page you can read. Three hundred and twenty is in the range people print. The converter did not pick these. The source width did. The PDF page was the same size every time.",
      ],
    },
    {
      type: "h2",
      text: "The PDF did not add detail, and JPEG made it worse",
    },
    {
      type: "p",
      parts: [
        "The embedded pixel size matched the source. The 500-pixel image was still 500 pixels across inside a page that displays it about 7.7 inches wide. That is the blur. Saving the PDF again, or running ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        ", does not resample those pixels. Compress rewrites structure. On a photo page measured the same day it changed the file by one byte. It will not sharpen an 11-pixel font.",
      ],
    },
    {
      type: "p",
      parts: [
        "JPEG is a second problem, because the tool does not keep the JPEG. It draws the image and embeds PNG. I saved each of the three text images as JPEG at quality 85, then pushed that JPEG through the same canvas path. The small JPEG was 140,940 bytes, larger than its 21,836-byte PNG, because JPEG is a poor fit for flat black type. The canvas PNG after that JPEG was 51,163 bytes and the PDF was 39,332 bytes, against 13,008 bytes when I started from the PNG. The DPI stayed 64.86. The middle JPEG was 527,451 bytes and became a 994,810-byte PDF. The large JPEG was 1,306,877 bytes and became a 2,722,240-byte PDF. Starting from PNG, those two PDFs were 423,862 and 1,033,453 bytes. So a JPEG of text both softens the strokes and, after this tool's PNG embed, can make a bigger file than the PNG you could have exported. The DPI numbers did not move. Sharpness was decided before the PDF existed.",
      ],
    },
    {
      type: "h2",
      text: "What to change before you convert",
    },
    {
      type: "ol",
      items: [
        [
          "Export or photograph the page larger. For an A4 page drawn about 555 points wide, 1,240 pixels across landed at about 161 DPI in this test, and 2,480 pixels landed at about 322 DPI. A 500-pixel-wide screenshot landed at about 65 DPI and is the one that looks soft.",
        ],
        [
          "Prefer PNG for screenshots and for scans of type. Use JPEG for photographs, and accept that this tool will re-encode them as PNG and may grow the file. Do not save a screenshot as JPEG first \"to make it smaller\" and then run it through JPG to PDF. The middle and large text samples got bigger, and the strokes picked up JPEG blocks.",
        ],
        [
          "Crop in the image editor, not by hoping the PDF will zoom. The tool fits the whole image inside the margin. A photo of a full desk scales the receipt down until the receipt's text is a small part of the 555-point width. Crop to the paper, then convert.",
        ],
        [
          "Do not upscale a small image in an editor and expect new detail. A 500-pixel image scaled to 2,480 pixels in a photo app is still 500 pixels of information, interpolated. The DPI math would look better and the letters would not. Start from a capture that was large.",
        ],
      ],
    },
    {
      type: "h2",
      text: "If the PDF is already blurry",
    },
    {
      type: "p",
      parts: [
        "Open the original image, not the PDF. If the image is already soft at 100 percent zoom, the PDF is faithfully soft. Take the photo again, closer, in more light, holding the phone parallel to the page. ",
        { href: "/blog/merge-scanned-pages-on-a-phone", label: "Merging scans on a phone" },
        " is the order problem that comes next, after the pictures are sharp enough. If the image is sharp and the PDF is soft, you converted a small export. Find the larger export. The PDF cannot be sharpened back into that larger file, including by ",
        { href: "/tools/pdf-to-jpg", label: "exporting the PDF to JPG" },
        " and converting again. That renders the soft page and embeds it a second time.",
      ],
    },
    {
      type: "p",
      parts: [
        "Text that was real text, and became blurry only after Word to PDF, is a different path. That tool draws an HTML preview to JPEG slices. It is a picture on purpose. If you need sharp, selectable type, export the PDF from Word or LibreOffice instead of from this page. The image tools are for images. They will not turn a photo of an invoice into a font. There is no OCR step in the fit. The line stays pixels, at the DPI the pixel count and the 555-point frame produce.",
      ],
    },
    {
      type: "h2",
      text: "Screenshots and phone photos are different widths",
    },
    {
      type: "p",
      parts: [
        "A screenshot of a window can be 500 pixels wide without looking small on your monitor, because the monitor shows it at one pixel per screen pixel. Placed on A4 it is asked to cover about 7.7 inches. That is the 64.86 DPI case, and it is the usual way a crisp screenshot becomes a soft PDF. A phone photo is often several thousand pixels on the long edge. Those survive the fit, and the failure mode is the opposite: the PDF is sharp and huge, because the PNG embed kept the pixels. Crop the photo to the page of text before you convert, so the pixels you keep are the letters, not the table.",
      ],
    },
    {
      type: "h2",
      text: "A check before you send",
    },
    {
      type: "p",
      parts: [
        "Open the PDF at 100 percent and look at a digit, not at the thumbnail. On the 65 DPI sample, the invoice total is the first thing that breaks. On the 322 DPI sample, the same sentence has several times the pixels across the same 555-point width. Zoom to 200 percent. If the strokes fall apart into blocks, either the source was small or it was a JPEG of type. Replace the source and convert once. A second conversion of the PDF you already have keeps the blocks and adds another PNG.",
      ],
    },
    {
      type: "p",
      parts: [
        "Page size does not rescue a small image. A3 would give the picture a larger box and, if you did not also supply more pixels, a lower DPI, not a higher one. The fix is more pixels in the file you add to the list, or a crop that spends those pixels on the text. The 15 December measurements are the three widths above, the 555-point draw, and the JPEG detour that grew the middle PDF from a 527,451-byte JPEG to 994,810 bytes without improving the 160.86 DPI. Bring a bigger picture. The tool will fit it. It will not invent it.",
      ],
    },
  ],
};

export const splitForSize: BlogPost = {
  slug: "split-a-pdf-to-fit-a-size-limit",
  category: "how-to",
  title: "How to Split a Large PDF to Fit an Email or Upload Limit",
  description:
    "An 8-page photo PDF was 39,615,519 bytes. Two parts were about 19.8 MB each. Four parts of two pages were 9,904,351 bytes each. Compressing a similar photo page saved one byte.",
  published: "2026-12-15",
  image: "/img/blog/split-for-size.svg",
  imageAlt: "One large PDF divided into parts that fit under a size line",
  keywords: [
    "split PDF for email size limit",
    "PDF too large to upload",
    "split PDF by file size",
    "PDF 10MB limit",
  ],
  tools: [
    {
      href: "/tools/split-pdf-online",
      label: "Split PDF",
      description: "Writes one file per group when you separate ranges with a vertical bar. It does not target a byte count.",
    },
    {
      href: "/tools/compress-pdf",
      label: "Compress PDF",
      description: "Worth one look on a text PDF. On a photo page it changed the size by one byte.",
    },
    {
      href: "/tools/extract-pdf-pages",
      label: "Extract PDF pages",
      description: "One smaller PDF when you need a few pages, not a stack of parts.",
    },
  ],
  blocks: [
    {
      type: "p",
      parts: [
        "Upload forms and mail servers care about bytes, and ",
        { href: "/tools/split-pdf-online", label: "Split PDF" },
        " cares about page ranges. It will not stop at 10 megabytes. You have to cut on purpose and then look at the size of each download. I built an 8-page PDF from eight 1,100 by 1,500 pixel noise images, each embedded the way image-to-PDF embeds a PNG, and merged them. The merged file was 39,615,519 bytes, about 39.6 MB. I then split it with the same copy-pages approach the splitter uses, into 2, 3, 4, and 8 parts, and wrote down every part.",
      ],
    },
    {
      type: "h2",
      text: "The part sizes",
    },
    {
      type: "p",
      parts: [
        "Two parts, pages 1–4 and 5–8, were 19,808,073 bytes each. The sum of the two files was 39,616,146 bytes, 627 bytes more than the original. Both parts are under 25,000,000 bytes and over 10,000,000 bytes. If the cap you were given is 25 MB in decimal bytes, two parts fit. If the cap is 10 MB, they do not.",
      ],
    },
    {
      type: "p",
      parts: [
        "Three parts used a page count of ceil(8 / 3), which is 3. Parts 1 and 2 were pages 1–3 and 4–6, 14,856,217 bytes each. Part 3 was pages 7–8, 9,904,351 bytes. The first two are under 25,000,000 and over 10,000,000. The last part is under both. Uneven tails are normal when the page count does not divide. You cannot assume the last part is the large one. Here it was the small one, because it had two pages of the same kind of image instead of three.",
      ],
    },
    {
      type: "p",
      parts: [
        "Four parts, two pages each, were 9,904,351 bytes each. That is under 10,000,000 bytes, by 95,649 bytes. Eight parts, one page each, were 4,952,485 bytes each. The single-page PDFs before the merge had been 4,952,486 bytes, one byte more than the split-out pages. The sum of the eight parts was 39,619,880 bytes, 4,361 bytes over the merged original. Splitting did not shrink the pile. It rearranged it into files that can pass a gate one at a time. The extra bytes are a new file wrapper per part, not a second copy of the images.",
      ],
    },
    {
      type: "h2",
      text: "Why compress did not change the plan",
    },
    {
      type: "p",
      parts: [
        "These pages are incompressible noise on purpose, a stand-in for photographs that are already compressed pixels. On a single photo page built the same way, 1,400 by 1,800, ",
        { href: "/tools/compress-pdf", label: "Compress PDF" },
        " moved the file from 7,563,284 bytes to 7,563,283. One byte. Running that pass on the 39.6 MB file before splitting would not have brought a four-page part under 10,000,000 bytes. The four-page part was 19.8 MB. You would need the pictures themselves to be smaller. A text PDF is the opposite case: a six-page text sample went from 15,010 bytes to 8,513. If you can select sentences, try one compress and read the number. If the pages are scans, skip the wish and cut pages. The longer account is ",
        { href: "/blog/why-a-pdf-is-large", label: "why a PDF is large" },
        ".",
      ],
    },
    {
      type: "h2",
      text: "How to make those cuts in the tool",
    },
    {
      type: "p",
      parts: [
        "Split PDF does not ask how many megabytes you need. In range mode, a vertical bar starts a new file. For the four-part result above, the range is 1-2|3-4|5-6|7-8. That is four downloads, not eight, and not one. A comma does not start a new file. 1-2,3-4 is a list of pages that becomes one file per page. That is easy to trip over if you wanted one file per chapter. The ",
        { href: "/blog/how-to-split-a-large-pdf-safely", label: "split guide" },
        " covers the bar in more detail. For a size cap, the bar is how you group the pages you already measured.",
      ],
    },
    {
      type: "p",
      parts: [
        "The tool will not tell you that two pages are 9,904,351 bytes. You learn that from the download. So the practical loop is: guess a group from the size of the whole file, split once, look at the size of the largest part, and split that part again if it is still over. On this sample the guess was easy because every page was the same kind of image. A real packet is not. A cover page of text and then a run of photos means a \"two pages\" group can be tiny or huge. Open the largest download. If it is over the cap, take those pages only and split them. Do not split the small parts a second time for symmetry.",
      ],
    },
    {
      type: "h2",
      text: "Pick the cap you were given",
    },
    {
      type: "ul",
      items: [
        [
          "I compared parts with 10,000,000 bytes and 25,000,000 bytes. Those are round decimal caps, not a measurement of Gmail or of a particular form. Read the number on the form. If it says 10 MB, find out whether they mean 10,000,000 or 10 times 1,024 times 1,024, which is 10,485,760. The four-part files at 9,904,351 fit under both. The two-part files at 19,808,073 fit under 25,000,000 and not under either 10 MB reading.",
        ],
        [
          "A part that is 95 kilobytes under the cap is fine until you add a cover email that itself has a limit on the total. If you are close, use the next smaller group. The eight single pages at about 4.95 MB had room. They are also eight attachments, which some forms reject for count rather than size.",
        ],
        [
          "Name the files with the page range. packet-p1-2.pdf is findable. Four files named document.pdf are not. The original 39,615,519-byte file stays the copy of record. The parts are for the gate.",
        ],
      ],
    },
    {
      type: "h2",
      text: "One worked set of ranges",
    },
    {
      type: "p",
      parts: [
        "For the file in this test, a 10,000,000-byte cap means the four-part cut. In the range box that is 1-2|3-4|5-6|7-8. Each download should land near 9,904,351 bytes if your file matches this sample, which a real scan will not. Use the shape of the result, not the exact byte. Download, look at the largest file in the folder, and only then decide the next cut. For a 25,000,000-byte cap, 1-4|5-8 matched the two parts at 19,808,073 bytes each. Mixing the bars, such as 1-3|4-8, was not what I measured. The three-part run was equal groups of three pages with a two-page tail, not a custom chapter break.",
      ],
    },
    {
      type: "p",
      parts: [
        "If your packet is text for the first twenty pages and photos after that, do not copy these ranges. Split at the boundary you can see. Put the text in one group and then cut the photo run into the groups whose downloads come in under the cap. The text group will be the small file. The photo groups will look like the parts above. Check the first and last page of each download against the range you typed. A bar in the wrong place is a wrong exhibit, even when every part happens to be under the cap. The original 39,615,519-byte file stays untouched on disk. The parts are extra files, slightly larger in total, and that is the trade.",
      ],
    },
    {
      type: "h2",
      text: "When splitting is the wrong cut",
    },
    {
      type: "p",
      parts: [
        "If the recipient needs one file, parts are a workaround they did not ask for. Then the lever is fewer pixels, not more PDFs. Resample the scans and build the PDF again. This site will not resample them for you. If they need three pages out of eighty, ",
        { href: "/tools/extract-pdf-pages", label: "extract those pages" },
        " into one PDF instead of splitting the whole book. Extraction copies the pages you tick into a single file, in page-number order.",
      ],
    },
    {
      type: "p",
      parts: [
        "If a part is still over the cap at one page, the page itself is over the cap. The one-page files here were about 4.95 MB, under a 10 MB gate and over a 2 MB gate I did not have to satisfy. A single phone photo run through JPG to PDF can land in that spot, because the PNG embed is large. Splitting a one-page PDF does not create a smaller page. Go back to the image and export a smaller one. Then make one PDF. The measurements to remember from this file are the 39,615,519-byte original, the 19,808,073-byte halves, the 9,904,351-byte pairs, and the one-byte compress on a photo page. The gate is in bytes. The tool gives you pages. You do the arithmetic in between, once, on the downloads you actually got.",
      ],
    },
  ],
};
