import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import BlogPage from "@/components/pages/BlogPage";
import JsonLd from "@/components/seo/JsonLd";
import SiteScripts from "@/components/seo/SiteScripts";
import { blogCategories, blogCategorySlugs, isBlogCategory } from "@/config/blogCategories";
import { postsInCategory } from "@/config/blogPosts";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return blogCategorySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isBlogCategory(slug)) {
    return {
      title: { absolute: "Category Not Found | QuickPDFKit" },
      robots: { index: false, follow: false },
    };
  }
  const category = blogCategories[slug];
  return pageMetadata({
    title: `${category.title} guides`,
    description: category.description,
    path: `/blog/category/${slug}`,
  });
}

export default async function GuideCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  if (!isBlogCategory(slug)) notFound();
  const category = blogCategories[slug];
  const path = `/blog/category/${slug}`;

  return (
    <div>
      <SiteScripts />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${category.title} guides`,
          description: category.description,
          url: `https://quickpdfkit.com${path}`,
          mainEntity: postsInCategory(slug).map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `https://quickpdfkit.com/blog/${post.slug}`,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/blog" },
          { name: category.title, path },
        ])}
      />
      <Header />
      <BlogPage category={slug} />
      <Footer />
    </div>
  );
}
