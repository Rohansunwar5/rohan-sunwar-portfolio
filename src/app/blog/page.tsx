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
    <section className="card min-h-[100svh] bg-white px-5 pb-28 pt-36 md:px-12 md:pb-36">
      <h1 className="display mb-14 text-[clamp(5rem,2rem+10vw,12rem)] italic">Writing</h1>
      <ul>
        {posts
          .sort((a, b) => (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1))
          .map((post) => (
            <li key={post.slug} className="border-t-[1.5px] border-black last:border-b-[1.5px]">
              <Link
                href={`/blog/${post.slug}`}
                className="-mx-4 grid grid-cols-12 gap-x-4 rounded-2xl px-4 py-8 transition-colors hover:bg-yellow md:gap-x-6"
              >
                <span className="col-span-12 heading md:col-span-7">
                  {post.metadata.title}
                </span>
                <span className="col-span-12 mt-4 md:col-span-4 md:col-start-9 md:mt-2">
                  <span className="label block text-black/60">{formatDate(post.metadata.publishedAt)}</span>
                  <span className="mt-2 block text-black/75">{post.metadata.summary}</span>
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
