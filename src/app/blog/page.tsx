import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = {
  title: "Writing",
  description: "Notes on building products: engineering, discovery and the move into product management.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="min-h-[100svh] px-4 pb-[140px] pt-[180px] md:px-6 md:pb-[180px]">
      <h1 className="mb-16 font-serif text-display-l text-fg">Writing</h1>
      <ul>
        {posts
          .sort((a, b) => (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1))
          .map((post) => (
            <li key={post.slug} className="border-t border-border-subtle last:border-b">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-12 gap-x-4 py-8 md:gap-x-6"
                data-cursor="View"
              >
                <span className="col-span-12 font-serif text-display-m text-fg transition-colors duration-300 group-hover:text-bg-highlight md:col-span-7">
                  {post.metadata.title}
                </span>
                <span className="col-span-12 mt-4 md:col-span-4 md:col-start-9 md:mt-2">
                  <span className="label block text-text-subtle">{formatDate(post.metadata.publishedAt)}</span>
                  <span className="mt-2 block text-small text-text-regular">{post.metadata.summary}</span>
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
