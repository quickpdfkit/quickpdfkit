import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HowWeTest from "@/components/pages/HowWeTest";
import JsonLd from "@/components/seo/JsonLd";
import SiteScripts from "@/components/seo/SiteScripts";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How we test",
  description:
    "QuickPDFKit tools run in the browser. Guide numbers come from sample files opened with pdf-lib and PDF.js. This page lists what was measured and what was not.",
  path: "/how-we-test",
  keywords: ["QuickPDFKit testing", "pdf-lib", "PDF.js", "how the guides are measured"],
});

export default function Page() {
  return (
    <div>
      <SiteScripts />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How we test", path: "/how-we-test" },
        ])}
      />
      <Header />
      <HowWeTest />
      <Footer />
    </div>
  );
}
