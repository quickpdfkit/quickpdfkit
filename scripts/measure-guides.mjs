/**
 * Reproduce the numbers cited in the guides.
 *
 * Uses pdf-lib (and pdf-lib-plus-encrypt for the password tool's API),
 * PDF.js legacy build, the `docx` package, and @napi-rs/canvas for the
 * image-to-PDF canvas → PNG step the browser tools do with a canvas.
 *
 * Run: node scripts/measure-guides.mjs
 */
import { createRequire } from "module";
import { pathToFileURL } from "url";
import { writeFileSync } from "fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const require = createRequire(import.meta.url);
const { PDFDocument: EncryptPDFDocument } = require("pdf-lib-plus-encrypt");
pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(
  require.resolve("pdfjs-dist/legacy/build/pdf.worker.mjs"),
).href;

const A4 = { width: 595, height: 842 };
const MARGIN = 20;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fitRect(imageWidth, imageHeight, pageWidth, pageHeight) {
  const imageAspect = imageWidth / imageHeight;
  const pageAspect = pageWidth / pageHeight;
  let drawWidth;
  let drawHeight;
  let x;
  let y;
  if (imageAspect > pageAspect) {
    drawWidth = pageWidth - MARGIN * 2;
    drawHeight = drawWidth / imageAspect;
    x = MARGIN;
    y = (pageHeight - drawHeight) / 2;
  } else {
    drawHeight = pageHeight - MARGIN * 2;
    drawWidth = drawHeight * imageAspect;
    x = (pageWidth - drawWidth) / 2;
    y = MARGIN;
  }
  const dpi = imageWidth / (drawWidth / 72);
  return {
    x: round(x),
    y: round(y),
    drawWidth: round(drawWidth),
    drawHeight: round(drawHeight),
    dpi: round(dpi),
  };
}

function round(n) {
  return Math.round(n * 100) / 100;
}

async function openWithPdfjs(bytes) {
  const pdf = await pdfjs.getDocument({
    data: new Uint8Array(bytes),
    disableWorker: true,
    isEvalSupported: false,
  }).promise;
  return pdf;
}

async function tryStep(label, fn) {
  try {
    const value = await fn();
    return { label, ok: true, value };
  } catch (error) {
    return {
      label,
      ok: false,
      name: error?.name ?? "Error",
      message: String(error?.message ?? error).slice(0, 500),
    };
  }
}

function drawLetter(page, font, lines, startY = 760) {
  let y = startY;
  for (const line of lines) {
    page.drawText(line, { x: 56, y, size: 11, font, color: rgb(0, 0, 0) });
    y -= 16;
  }
}

const LETTER_PARAGRAPHS = [
  "Dear hiring manager,",
  "I am writing to apply for the operations role advertised on 2 December 2026. I have spent four years coordinating document packets for a logistics team in Melbourne: contracts, delivery scans, and signed receipts that have to leave as one file.",
  "The attached summary is three pages. Page one is this letter. Page two lists the three shipments I closed in November, with the dates and the file sizes of the scans. Page three is a short note on how I check a packet before I send it.",
  "I can start on 19 January 2027. Thank you for reading this.",
  "Haitham Maj",
];

function wrapParagraph(text, font, size, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function buildTextPdf(paragraphs) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const maxWidth = 480;
  const lines = paragraphs.flatMap((paragraph) => [
    ...wrapParagraph(paragraph, font, 11, maxWidth),
    "",
  ]);
  const linesPerPage = 42;
  for (let i = 0; i < lines.length; i += linesPerPage) {
    const page = pdf.addPage([A4.width, A4.height]);
    drawLetter(page, font, lines.slice(i, i + linesPerPage));
  }
  pdf.setTitle("Sample letter");
  pdf.setAuthor("Haitham Maj");
  pdf.setSubject("Measurement sample");
  pdf.setKeywords(["sample", "letter"]);
  pdf.setProducer("pdf-lib measurement");
  pdf.setCreator("scripts/measure-guides.mjs");
  const bytes = await pdf.save({ useObjectStreams: false });
  return { bytes: new Uint8Array(bytes), pages: pdf.getPageCount() };
}

async function compressLikeTool(bytes) {
  const pdfDoc = await PDFDocument.load(bytes);
  const next = await PDFDocument.create();
  const pages = await next.copyPages(pdfDoc, pdfDoc.getPageIndices());
  pages.forEach((page) => next.addPage(page));
  const out = await next.save({ useObjectStreams: true });
  return new Uint8Array(out);
}

async function hyperLikeTool(bytes) {
  const pdfDoc = await PDFDocument.load(bytes, { updateMetadata: false });
  pdfDoc.setTitle("");
  pdfDoc.setAuthor("");
  pdfDoc.setSubject("");
  pdfDoc.setKeywords([]);
  pdfDoc.setProducer("");
  pdfDoc.setCreator("");
  const out = await pdfDoc.save({ useObjectStreams: true, addDefaultPage: false });
  return new Uint8Array(out);
}

function photoPng(width, height, seed) {
  const rand = mulberry32(seed);
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(width, height);
  for (let i = 0; i < width * height; i++) {
    const n = Math.floor(rand() * 256);
    image.data[i * 4] = n;
    image.data[i * 4 + 1] = Math.floor(rand() * 256);
    image.data[i * 4 + 2] = Math.floor(rand() * 256);
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toBuffer("image/png");
}

function textImage(width, height, fontPx) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#111111";
  ctx.font = `${fontPx}px sans-serif`;
  const sample =
    "Invoice 1842  Total AUD 240.00  Due 15 December 2026  Account 039184";
  const lineHeight = Math.round(fontPx * 1.45);
  let y = Math.round(fontPx * 2);
  let line = 0;
  while (y < height - fontPx) {
    ctx.fillText(`${line + 1}. ${sample}`, Math.round(fontPx * 0.8), y);
    y += lineHeight;
    line += 1;
  }
  return {
    png: canvas.toBuffer("image/png"),
    jpeg: canvas.toBuffer("image/jpeg", 85),
    lines: line,
    fontPx,
    width,
    height,
  };
}

async function imageToPdfLikeTool(pngBytes, pageSize = A4) {
  const image = await loadImage(pngBytes);
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);
  const reencoded = canvas.toBuffer("image/png");
  const pdf = await PDFDocument.create();
  const embedded = await pdf.embedPng(reencoded);
  const fit = fitRect(embedded.width, embedded.height, pageSize.width, pageSize.height);
  const page = pdf.addPage([pageSize.width, pageSize.height]);
  page.drawImage(embedded, {
    x: fit.x,
    y: fit.y,
    width: fit.drawWidth,
    height: fit.drawHeight,
  });
  const bytes = new Uint8Array(await pdf.save());
  return {
    sourcePngBytes: pngBytes.length,
    canvasPngBytes: reencoded.length,
    embeddedWidth: embedded.width,
    embeddedHeight: embedded.height,
    fit,
    pdfBytes: bytes.length,
    bytes,
  };
}

async function mergeLikeTool(files) {
  const out = await PDFDocument.create();
  for (const file of files) {
    const src = await PDFDocument.load(file);
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((page) => out.addPage(page));
  }
  const bytes = new Uint8Array(await out.save());
  return { bytes, pages: out.getPageCount(), size: bytes.length };
}

async function pageTexts(bytes) {
  const pdf = await openWithPdfjs(bytes);
  const texts = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    texts.push(content.items.map((item) => item.str).join(" ").replace(/\s+/g, " ").trim());
  }
  return texts;
}

async function splitLikeParts(bytes, partCount) {
  const pdfDoc = await PDFDocument.load(bytes);
  const totalPages = pdfDoc.getPageCount();
  const pagesPerPart = Math.ceil(totalPages / partCount);
  const parts = [];
  let start = 0;
  for (let i = 0; i < partCount; i++) {
    const next = await PDFDocument.create();
    const end = Math.min(start + pagesPerPart, totalPages);
    const copied = await next.copyPages(
      pdfDoc,
      Array.from({ length: end - start }, (_, j) => start + j),
    );
    copied.forEach((page) => next.addPage(page));
    const out = new Uint8Array(await next.save());
    parts.push({
      part: i + 1,
      pageStart: start + 1,
      pageEnd: end,
      pages: end - start,
      bytes: out.length,
    });
    start = end;
  }
  return { totalPages, pagesPerPart, parts, sumBytes: parts.reduce((s, p) => s + p.bytes, 0) };
}

const report = {};

const textPdf = await buildTextPdf(LETTER_PARAGRAPHS);
const textCompressed = await compressLikeTool(textPdf.bytes);
const textCompressedAgain = await compressLikeTool(textCompressed);
const textHyper = await hyperLikeTool(textPdf.bytes);

report.textPdf = {
  pages: textPdf.pages,
  originalBytes: textPdf.bytes.length,
  compressPdfBytes: textCompressed.length,
  secondCompressBytes: textCompressedAgain.length,
  hyperCompressBytes: textHyper.length,
  header: Buffer.from(textPdf.bytes.slice(0, 8)).toString("latin1"),
};

const longParagraphs = [];
for (let i = 0; i < 40; i++) {
  longParagraphs.push(
    `Section ${i + 1}. ${LETTER_PARAGRAPHS[1]} The file for this section was exported from a word processor and still has a real text layer, so a search for the word Melbourne should find it.`,
  );
}
const longText = await buildTextPdf(longParagraphs);
const longCompressed = await compressLikeTool(longText.bytes);
report.longTextPdf = {
  pages: longText.pages,
  originalBytes: longText.bytes.length,
  compressPdfBytes: longCompressed.length,
};

const photo = photoPng(1400, 1800, 20261215);
const photoJpegCanvas = createCanvas(1400, 1800);
{
  const img = await loadImage(photo);
  photoJpegCanvas.getContext("2d").drawImage(img, 0, 0);
}
const photoJpeg = photoJpegCanvas.toBuffer("image/jpeg", 85);
const onePhotoPdf = await imageToPdfLikeTool(photo);
const photoCompressed = await compressLikeTool(onePhotoPdf.bytes);
const photoHyper = await hyperLikeTool(onePhotoPdf.bytes);
report.photoPage = {
  pngBytes: photo.length,
  jpegQuality85Bytes: photoJpeg.length,
  canvasPngBytes: onePhotoPdf.canvasPngBytes,
  pdfBytes: onePhotoPdf.pdfBytes,
  fit: onePhotoPdf.fit,
  embeddedWidth: onePhotoPdf.embeddedWidth,
  embeddedHeight: onePhotoPdf.embeddedHeight,
  compressPdfBytes: photoCompressed.length,
  hyperCompressBytes: photoHyper.length,
};

const textImages = {
  small: textImage(500, 707, 11),
  screen: textImage(1240, 1754, 22),
  print: textImage(2480, 3508, 42),
};
report.textImages = {};
for (const [name, image] of Object.entries(textImages)) {
  const made = await imageToPdfLikeTool(image.png);
  const fromJpeg = await imageToPdfLikeTool(image.jpeg);
  report.textImages[name] = {
    fontPx: image.fontPx,
    lines: image.lines,
    width: image.width,
    height: image.height,
    pngBytes: image.png.length,
    jpegQuality85Bytes: image.jpeg.length,
    pdfFromPng: {
      pdfBytes: made.pdfBytes,
      canvasPngBytes: made.canvasPngBytes,
      fit: made.fit,
    },
    pdfFromJpegSource: {
      sourceJpegBytes: image.jpeg.length,
      canvasPngBytes: fromJpeg.canvasPngBytes,
      pdfBytes: fromJpeg.pdfBytes,
      fit: fromJpeg.fit,
    },
  };
}

const scanLabels = ["Cover", "Page 2", "Page 3", "Signature"];
const scanFiles = [];
for (let i = 0; i < scanLabels.length; i++) {
  const canvas = createCanvas(900, 1200);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 900, 1200);
  ctx.fillStyle = "#111111";
  ctx.font = "64px sans-serif";
  ctx.fillText(scanLabels[i], 80, 200);
  ctx.font = "28px sans-serif";
  ctx.fillText(`Scan label ${i + 1} of 4`, 80, 280);
  const png = canvas.toBuffer("image/png");
  const made = await imageToPdfLikeTool(png);
  const withText = await PDFDocument.load(made.bytes);
  const font = await withText.embedFont(StandardFonts.Helvetica);
  withText.getPages()[0].drawText(scanLabels[i], {
    x: 48,
    y: 48,
    size: 12,
    font,
    color: rgb(0, 0, 0),
  });
  const bytes = new Uint8Array(await withText.save());
  scanFiles.push({ label: scanLabels[i], bytes, size: bytes.length });
}
const wrongOrder = [scanFiles[0], scanFiles[2], scanFiles[1], scanFiles[3]];
const rightOrder = scanFiles;
const mergedWrong = await mergeLikeTool(wrongOrder.map((f) => f.bytes));
const mergedRight = await mergeLikeTool(rightOrder.map((f) => f.bytes));
report.phoneMerge = {
  sources: scanFiles.map((f) => ({ label: f.label, bytes: f.size })),
  sourceSumBytes: scanFiles.reduce((s, f) => s + f.size, 0),
  wrongOrderBytes: mergedWrong.size,
  wrongOrderPages: mergedWrong.pages,
  wrongOrderText: await pageTexts(mergedWrong.bytes),
  rightOrderBytes: mergedRight.size,
  rightOrderText: await pageTexts(mergedRight.bytes),
};

const formPdf = await PDFDocument.create();
const formFont = await formPdf.embedFont(StandardFonts.Helvetica);
const formPage = formPdf.addPage([A4.width, A4.height]);
formPage.drawText("Name", { x: 56, y: 760, size: 12, font: formFont });
const form = formPdf.getForm();
const nameField = form.createTextField("full_name");
nameField.addToPage(formPage, { x: 56, y: 720, width: 280, height: 22 });
nameField.setText("");
formPage.drawText("Signature", { x: 56, y: 180, size: 12, font: formFont });
const unsigned = new Uint8Array(await formPdf.save());
const signed = await PDFDocument.load(unsigned);
const mark = createCanvas(320, 80);
{
  const ctx = mark.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 320, 80);
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, 50);
  ctx.bezierCurveTo(40, 10, 80, 70, 140, 40);
  ctx.bezierCurveTo(180, 20, 220, 60, 300, 30);
  ctx.stroke();
}
const markPng = await signed.embedPng(mark.toBuffer("image/png"));
signed.getPages()[0].drawImage(markPng, { x: 56, y: 120, width: 180, height: 45 });
const signedBytes = new Uint8Array(await signed.save());
const signedLoaded = await PDFDocument.load(signedBytes);
const signedField = signedLoaded.getForm().getTextField("full_name").getText();
const filled = await PDFDocument.load(unsigned);
filled.getForm().getTextField("full_name").setText("Haitham Maj");
const filledBytes = new Uint8Array(await filled.save());
const filledLoaded = await PDFDocument.load(filledBytes);
report.form = {
  unsignedBytes: unsigned.length,
  visualSignatureOnlyBytes: signedBytes.length,
  fieldValueAfterVisualSignature: signedField ?? "",
  fieldValueAfterSetText: filledLoaded.getForm().getTextField("full_name").getText() ?? "",
  filledBytes: filledBytes.length,
  pdfjsSawFieldText: await pageTexts(filledBytes),
};

const plain = await PDFDocument.create();
plain.addPage([A4.width, A4.height]).drawText("Open me", {
  x: 72,
  y: 720,
  size: 18,
  font: await plain.embedFont(StandardFonts.Helvetica),
});
const plainBytes = new Uint8Array(await plain.save());
const encDoc = await EncryptPDFDocument.load(plainBytes);
encDoc.encrypt({
  userPassword: "sample-pass-2026",
  ownerPassword: "sample-pass-2026",
  permissions: {
    printing: "highResolution",
    modifying: false,
    copying: false,
    annotating: false,
    fillingForms: false,
    contentAccessibility: false,
    documentAssembly: false,
  },
});
const encrypted = new Uint8Array(await encDoc.save({ useObjectStreams: false }));
const truncated = plainBytes.slice(0, Math.floor(plainBytes.length * 0.4));
const htmlBytes = new TextEncoder().encode("<!doctype html><title>not a pdf</title><p>This is HTML.</p>");
const emptyBytes = new Uint8Array();

report.openAttempts = {
  plainBytes: plainBytes.length,
  encryptedBytes: encrypted.length,
  truncatedBytes: truncated.length,
  htmlBytes: htmlBytes.length,
  pdfjsPlain: await tryStep("pdfjs plain", async () => {
    const pdf = await openWithPdfjs(plainBytes);
    return { pages: pdf.numPages };
  }),
  pdfLibPlain: await tryStep("pdf-lib plain", async () => {
    const pdf = await PDFDocument.load(plainBytes);
    return { pages: pdf.getPageCount() };
  }),
  pdfjsEncrypted: await tryStep("pdfjs encrypted", async () => {
    const pdf = await openWithPdfjs(encrypted);
    return { pages: pdf.numPages };
  }),
  pdfLibEncrypted: await tryStep("pdf-lib encrypted", async () => {
    const pdf = await PDFDocument.load(encrypted);
    return { pages: pdf.getPageCount() };
  }),
  pdfLibEncryptedIgnore: await tryStep("pdf-lib encrypted ignoreEncryption", async () => {
    const pdf = await PDFDocument.load(encrypted, { ignoreEncryption: true });
    return { pages: pdf.getPageCount() };
  }),
  pdfjsTruncated: await tryStep("pdfjs truncated", () => openWithPdfjs(truncated).then((p) => p.numPages)),
  pdfLibTruncated: await tryStep("pdf-lib truncated", async () => {
    const pdf = await PDFDocument.load(truncated);
    return pdf.getPageCount();
  }),
  pdfjsHtml: await tryStep("pdfjs html renamed", () => openWithPdfjs(htmlBytes).then((p) => p.numPages)),
  pdfLibHtml: await tryStep("pdf-lib html renamed", async () => {
    const pdf = await PDFDocument.load(htmlBytes);
    return pdf.getPageCount();
  }),
  pdfjsEmpty: await tryStep("pdfjs empty", () => openWithPdfjs(emptyBytes).then((p) => p.numPages)),
  pdfLibEmpty: await tryStep("pdf-lib empty", async () => {
    const pdf = await PDFDocument.load(emptyBytes);
    return pdf.getPageCount();
  }),
};

const latin = Buffer.from(plainBytes).toString("latin1");
report.pdfa = {
  header: Buffer.from(plainBytes.slice(0, 8)).toString("latin1"),
  containsPdfaid: latin.includes("pdfaid"),
  containsOutputIntent: latin.includes("OutputIntent"),
  containsXpacket: latin.toLowerCase().includes("xpacket"),
  containsPdfa: latin.toLowerCase().includes("pdf/a") || latin.includes("pdfaid"),
  pageCount: 1,
  bytes: plainBytes.length,
};

const docxParagraphs = LETTER_PARAGRAPHS.map(
  (text) =>
    new Paragraph({
      children: [new TextRun(text)],
    }),
);
const docx = await Packer.toBuffer(
  new Document({
    sections: [{ children: docxParagraphs }],
  }),
);
const letterPdf = await buildTextPdf(LETTER_PARAGRAPHS);
report.letterCompare = {
  paragraphs: LETTER_PARAGRAPHS.length,
  characters: LETTER_PARAGRAPHS.join(" ").length,
  words: LETTER_PARAGRAPHS.join(" ").split(/\s+/).filter(Boolean).length,
  docxBytes: docx.length,
  pdfBytes: letterPdf.bytes.length,
  pdfPages: letterPdf.pages,
};

const bigPages = [];
for (let i = 0; i < 8; i++) {
  const png = photoPng(1100, 1500, 1000 + i);
  const made = await imageToPdfLikeTool(png);
  bigPages.push(made.bytes);
}
const big = await mergeLikeTool(bigPages);
const caps = [10_000_000, 25_000_000];
report.sizeSplit = {
  pages: big.pages,
  bytes: big.size,
  singlePageBytes: bigPages.map((b) => b.length),
  caps,
  byPartCount: {},
};
for (const count of [2, 3, 4, 8]) {
  report.sizeSplit.byPartCount[count] = await splitLikeParts(big.bytes, count);
}

const outPath = new URL("./guide-measurements.json", import.meta.url);
writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
