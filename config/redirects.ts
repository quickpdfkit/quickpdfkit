import { coreToolIds } from "./toolPages";
import { toolsMap } from "./tools";

/**
 * Non-core tool URLs permanent-redirect to the closest core tool.
 * Keys must cover every toolsMap id that is not a core tool.
 */
export const toolRedirectTargets: Record<string, string> = {
  "merge-pdf-and-images": "merge-pdf",
  "merge-pdf-text": "merge-pdf",
  "split-pdf-into-parts": "split-pdf-online",
  "split-pdf-text": "split-pdf-online",
  "add-blank-pages-to-pdf": "merge-pdf",
  "add-pdf-meta-data": "protect-pdf",
  "add-stroke-to-pdf": "edit-pdf",
  "crop-pdf-online": "crop-pdf",
  "reverse-pdf": "merge-pdf",
  "pdf-reader": "edit-pdf",
  "extract-images-from-pdf": "pdf-to-jpg",
  "png-to-pdf-converter": "image-to-pdf-converter",
  "webp-to-pdf-converter": "image-to-pdf-converter",
  "svg-to-pdf-converter": "image-to-pdf-converter",
  "ico-to-pdf": "image-to-pdf-converter",
  "tga-to-pdf-converter": "image-to-pdf-converter",
  "pdf-to-image-converter": "pdf-to-jpg",
  "pdf-to-png": "pdf-to-jpg",
  "pdf-to-webp-converter": "pdf-to-jpg",
  "word-to-pdf-simple": "word-to-pdf",
  "pdf-to-word-simple": "convert-pdf-to-word",
  "excel-to-pdf": "word-to-pdf",
  "convert-pdf-to-excel": "convert-pdf-to-word",
  "text-to-pdf-converter": "word-to-pdf",
  "txt-to-pdf-converter": "word-to-pdf",
  "pdf-to-text": "convert-pdf-to-word",
  "json-to-pdf": "word-to-pdf",
  "pdf-to-json": "convert-pdf-to-word",
  "translate-pdf-text": "convert-pdf-to-word",
  "hyper-compress-pdf": "compress-pdf",
};

const coreIds = new Set<string>(coreToolIds);

export function missingToolRedirects(): string[] {
  return Object.keys(toolsMap).filter(
    (id) => !coreIds.has(id) && !toolRedirectTargets[id],
  );
}

export function toolRedirectRules(): {
  source: string;
  destination: string;
  permanent: true;
}[] {
  const missing = missingToolRedirects();
  if (missing.length > 0) {
    throw new Error(`Missing redirect targets: ${missing.join(", ")}`);
  }

  return Object.entries(toolRedirectTargets).map(([from, to]) => ({
    source: `/tools/${from}`,
    destination: `/tools/${to}`,
    permanent: true,
  }));
}
