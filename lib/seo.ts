import type { Metadata } from "next";
import { OG_LOCALE, type AppLocale } from "@/lib/i18n/locales";

export const SITE_NAME = "QuickPDFKit";
export const SITE_URL = "https://quickpdfkit.com";

export const HOME_TITLE =
  "QuickPDFKit — Free, Private, In-Browser PDF Tools";

export const HOME_DESCRIPTION =
  "QuickPDFKit is a free PDF toolkit that runs in your browser. Merge, split, compress, convert, edit, and protect PDFs privately — no account required.";

export const HOME_KEYWORDS = [
  "QuickPDFKit",
  "free PDF tools",
  "private PDF editor",
  "in-browser PDF tools",
  "merge PDF",
  "split PDF",
  "compress PDF",
  "PDF converter",
  "PDF to Word",
  "image to PDF",
  "edit PDF online",
];

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Visible pages that should not appear in Google's index. */
export const NOINDEX_FOLLOW = "noindex,follow";

export const AUTHOR_NAME = "Haitham Maj";
export const AUTHOR_PATH = "/about/haitham-maj";

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  locale = "en",
  noIndex = false,
  canonicalPath,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  locale?: AppLocale;
  noIndex?: boolean;
  canonicalPath?: string;
  robots?: NonNullable<Metadata["robots"]>;
}): Metadata {
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`;
  const canonical = canonicalPath ?? path;
  const robotsValue = robots ?? (noIndex ? { index: false, follow: false } : undefined);

  return {
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url: canonical,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    ...(robotsValue ? { robots: robotsValue } : {}),
  };
}

type HowToStep = { name: string; text: string };

export function softwareApplicationJsonLd(
  description: string,
  featureList: string[],
  path = "/",
) {
  return {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "SoftwareApplication"],
    name: SITE_NAME,
    url: absoluteUrl(path),
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    browserRequirements: "Requires a modern web browser.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isAccessibleForFree: true,
    featureList,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl(path),
    },
  };
}

export function webApplicationJsonLd({
  name,
  description,
  path,
  homePath = "/",
}: {
  name: string;
  description: string;
  path: string;
  homePath?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    browserRequirements: "Requires a modern web browser.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isAccessibleForFree: true,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl(homePath),
    },
  };
}

export function howToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function blogPostingJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
  imagePath,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  imagePath?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified ?? datePublished,
    mainEntityOfPage: absoluteUrl(path),
    url: absoluteUrl(path),
    image: absoluteUrl(imagePath ?? "/og-image.png"),
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: absoluteUrl(AUTHOR_PATH),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/og-image.png"),
      },
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR_NAME,
    url: absoluteUrl(AUTHOR_PATH),
    jobTitle: "Independent developer",
    description:
      "Independent developer in Melbourne, Australia. Builds and tests the PDF tools on QuickPDFKit.",
    homeLocation: {
      "@type": "Place",
      name: "Melbourne, Australia",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogIndexJsonLd(
  posts: { title: string; path: string; description: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Guides`,
    url: absoluteUrl("/blog"),
    description:
      "Guides by Haitham Maj on merging, compressing, converting, splitting, and fixing PDFs in the browser.",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: absoluteUrl(post.path),
    })),
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
