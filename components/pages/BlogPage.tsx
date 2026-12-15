import Image from "next/image";
import Link from "next/link";
import { blogCategories, blogCategorySlugs, type BlogCategorySlug } from "@/config/blogCategories";
import {
  blogPosts,
  blogReadingMinutes,
  postsInCategory,
  type BlogPost,
} from "@/config/blogPosts";
import { AUTHOR_NAME } from "@/lib/seo";

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden flex flex-col hover:border-orange-200 hover:shadow-lg transition-shadow">
      <Link href={`/blog/${post.slug}`} className="group flex flex-col flex-1">
        <div className="relative w-full h-48 bg-orange-50">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <p className="text-sm text-gray-500 mb-2">
            <span className="text-orange-600 font-medium">{blogCategories[post.category].title}</span>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span aria-hidden="true"> · </span>
            {blogReadingMinutes(post)} min read
            <span aria-hidden="true"> · </span>
            {AUTHOR_NAME}
          </p>
          <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600">
            {post.title}
          </h2>
          <p className="text-gray-700 text-sm sm:text-base flex-1">
            {post.description}
          </p>
          <span className="mt-4 text-sm font-semibold text-orange-600">
            Read the guide
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function BlogPage({ category }: { category?: BlogCategorySlug }) {
  const posts = category ? postsInCategory(category) : blogPosts;
  const current = category ? blogCategories[category] : null;

  return (
    <section className="py-32 px-4 bg-gradient-to-br from-orange-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-center">
          {current ? current.title : "Guides"}
        </h1>
        <p className="text-gray-700 text-base sm:text-lg text-center max-w-3xl mx-auto mb-8">
          {current
            ? current.description
            : "Notes on merging, compressing, converting, splitting, and sending PDFs. The tools run in your browser. Where a guide cites a size or an error, that figure was measured."}
        </p>
        <nav aria-label="Guide categories" className="flex flex-wrap justify-center gap-3 mb-12">
          <Link
            href="/blog"
            className={`px-4 py-2 rounded-full text-sm font-medium border ${
              category ? "bg-white text-gray-700 border-gray-200" : "bg-orange-500 text-white border-orange-500"
            }`}
          >
            All guides
          </Link>
          {blogCategorySlugs.map((slug) => (
            <Link
              key={slug}
              href={`/blog/category/${slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium border ${
                category === slug
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-200"
              }`}
            >
              {blogCategories[slug].title}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
