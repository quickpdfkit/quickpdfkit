import SiteScripts from "@/components/seo/SiteScripts";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import BlogPage from "@/components/pages/BlogPage";
import JsonLd from "@/components/seo/JsonLd";
import { blogPosts } from "@/config/blogPosts";
import { blogIndexJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guides",
  description:
    "Guides from Haitham Maj on merging, splitting, compressing, converting, and fixing PDFs in the browser, with measured file sizes where a number is cited.",
  path: "/blog",
  keywords: [
    "QuickPDFKit blog",
    "PDF tips",
    "PDF guides",
    "merge PDF",
    "compress PDF",
    "edit PDF online",
  ],
});

const page = () => {
  return (
    <div>
      <SiteScripts />
      <JsonLd
        data={blogIndexJsonLd(
          blogPosts.map((post) => ({
            title: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
          })),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/blog" },
        ])}
      />
      <Header />
      <BlogPage />
      <Footer />
    </div>
  );
};

export default page;
