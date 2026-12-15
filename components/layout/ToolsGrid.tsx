"use client";

import ToolCard from "./ToolCard";
import { useLocalizedTools } from "@/components/i18n/useLocalizedTools";

const groups: { title: string; lede: string; ids: string[] }[] = [
  {
    title: "Combine and split",
    lede: "Put pages together, pull a section out, or drop the pages that should not go out.",
    ids: ["merge-pdf", "split-pdf-online", "extract-pdf-pages", "remove-pdf-pages"],
  },
  {
    title: "Convert",
    lede: "Turn photos, screenshots, or a Word file into a PDF, or pull text and pictures back out.",
    ids: ["jpg-to-pdf", "image-to-pdf-converter", "pdf-to-jpg", "word-to-pdf", "convert-pdf-to-word"],
  },
  {
    title: "Compress",
    lede: "Rewrite the file and read the before and after sizes. Photos inside the PDF are not recompressed.",
    ids: ["compress-pdf"],
  },
  {
    title: "Edit and secure",
    lede: "Mark a page, number it, crop or turn it, then sign or password-protect the copy you send.",
    ids: [
      "edit-pdf",
      "add-text-to-pdf",
      "add-watermark-to-pdf",
      "add-page-number-to-pdf",
      "crop-pdf",
      "rotate-pdf",
      "sign-pdf",
      "protect-pdf",
    ],
  },
];

export default function ToolsGrid() {
  const tools = useLocalizedTools();
  const byId = new Map(tools.map((tool) => [tool.id, tool]));

  return (
    <section className="relative py-20 px-4 overflow-hidden bg-white" id="tools">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Eighteen <span className="text-orange-500">PDF tools</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            One page per job. Image converters are not repeated once for every file extension, and each tool below has a written guide on the same page.
          </p>
        </div>

        <div className="space-y-16">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-2xl font-semibold text-gray-900">{group.title}</h3>
              <p className="text-gray-600 mt-2 mb-6 max-w-3xl">{group.lede}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {group.ids.map((id, index) => {
                  const tool = byId.get(id);
                  if (!tool) return null;
                  return <ToolCard key={tool.href} {...tool} index={index} />;
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
