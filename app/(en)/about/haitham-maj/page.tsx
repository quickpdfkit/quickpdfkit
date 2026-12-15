import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AuthorPage from "@/components/pages/AuthorPage";
import JsonLd from "@/components/seo/JsonLd";
import SiteScripts from "@/components/seo/SiteScripts";
import { breadcrumbJsonLd, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Haitham Maj",
  description:
    "Haitham Maj is an independent developer in Melbourne, Australia. He builds and tests the PDF tools on QuickPDFKit.",
  path: "/about/haitham-maj",
  keywords: ["Haitham Maj", "QuickPDFKit", "Melbourne", "PDF tools"],
});

export default function Page() {
  return (
    <div>
      <SiteScripts />
      <JsonLd data={personJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Haitham Maj", path: "/about/haitham-maj" },
        ])}
      />
      <Header />
      <AuthorPage />
      <Footer />
    </div>
  );
}
