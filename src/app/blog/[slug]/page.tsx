import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

// Only the posts in /content exist; any other slug is a 404 (getPost would throw on a missing file).
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata | undefined> {
  const post = await getPost(params.slug);
  const { title, publishedAt: publishedTime, summary: description, image } = post.metadata;
  // There is no /og image route, so only posts with their own image get one.
  const images = image ? [`${DATA.url}${image}`] : undefined;

  return {
    title,
    description,
    openGraph: { title, description, type: "article", publishedTime, url: `${DATA.url}/blog/${post.slug}`, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
  };
}

export default async function Blog({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  return (
    <article data-theme="invert" className="min-h-[100svh] bg-bg px-4 pb-[140px] pt-[180px] md:px-6 md:pb-[180px]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            ...(post.metadata.image && { image: `${DATA.url}${post.metadata.image}` }),
            url: `${DATA.url}/blog/${post.slug}`,
            author: { "@type": "Person", name: DATA.name },
          }),
        }}
      />
      <div className="mx-auto max-w-[680px]">
        <p className="label text-text-subtle">{formatDate(post.metadata.publishedAt)}</p>
        <h1 className="mt-4 font-serif text-display-l text-fg">{post.metadata.title}</h1>
        <div className="prose mt-12 max-w-none" dangerouslySetInnerHTML={{ __html: post.source }} />
      </div>
    </article>
  );
}
