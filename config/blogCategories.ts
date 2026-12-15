export const blogCategorySlugs = [
  "troubleshooting",
  "how-to",
  "comparisons",
  "explainers",
] as const;

export type BlogCategorySlug = (typeof blogCategorySlugs)[number];

export type BlogCategory = {
  slug: BlogCategorySlug;
  title: string;
  description: string;
};

export const blogCategories: Record<BlogCategorySlug, BlogCategory> = {
  troubleshooting: {
    slug: "troubleshooting",
    title: "Troubleshooting",
    description:
      "What to check when a PDF will not open, a page looks soft, or a conversion does not match the file you started with.",
  },
  "how-to": {
    slug: "how-to",
    title: "How-to",
    description:
      "Step-by-step jobs on the tools: merge, split, compress, sign, and clean up a scan, including the limits of each step.",
  },
  comparisons: {
    slug: "comparisons",
    title: "Comparisons",
    description:
      "PDF against Word or DOCX when you are about to send a file, and when converting is the wrong move.",
  },
  explainers: {
    slug: "explainers",
    title: "Explainers",
    description:
      "What a PDF file is doing: why it is large, what PDF/A asks for, and what stays on your computer when a tool runs in the browser.",
  },
};

export function isBlogCategory(value: string): value is BlogCategorySlug {
  return (blogCategorySlugs as readonly string[]).includes(value);
}
