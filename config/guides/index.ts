import { blurryText, fillAndSign, pdfA, splitForSize } from "@/config/guides/part2";
import { pdfVsDocx, phoneMerge, whyLarge, wontOpen } from "@/config/guides/part1";
import type { BlogPost } from "@/config/blogPosts";

export const newGuides: BlogPost[] = [
  wontOpen,
  whyLarge,
  pdfVsDocx,
  phoneMerge,
  fillAndSign,
  pdfA,
  blurryText,
  splitForSize,
];
