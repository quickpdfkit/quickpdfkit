import Link from "next/link";
import { blogCategories } from "@/config/blogCategories";
import { blogReadingMinutes, postsByDate } from "@/config/blogPosts";

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export default function LatestGuides() {
  const posts = postsByDate().slice(0, 8);

  return (
    <section className="bg-orange-50/60 px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Latest guides</h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Notes from testing the tools: file sizes, failure messages, and the cases where a button does not do what the label suggests.
            </p>
          </div>
          <Link href="/blog" className="font-semibold text-orange-600 hover:text-orange-700">
            All guides
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block h-full bg-white rounded-xl border border-gray-200 p-6 hover:border-orange-300 hover:shadow-md"
              >
                <p className="text-sm text-orange-600 font-medium mb-2">
                  {blogCategories[post.category].title}
                </p>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-600 text-sm leading-6 mb-4">{post.description}</p>
                <p className="text-sm text-gray-500">
                  <time dateTime={post.published}>{formatDate(post.published)}</time>
                  <span aria-hidden="true"> · </span>
                  {blogReadingMinutes(post)} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
