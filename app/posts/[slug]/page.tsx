import { notFound } from "next/navigation";

import { MediaFigure } from "@/components/media-figure";
import { getPostBySlug, publishedPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

interface PostProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (post == null) notFound();

  return (
    <article className="content-stack">
      <header className="page-intro">
        <h1 className="page-heading">{post.title}</h1>
        {post.description && <p>{post.description}</p>}
      </header>
      <div className="prose editorial-prose">
        {post.cover && (
          <MediaFigure
            image={post.cover}
            alt={post.title}
            sizes="(min-width: 48rem) 42rem, 100vw"
          />
        )}
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}

export async function generateMetadata({ params }: PostProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (post == null) notFound();
  return pageMetadata({
    path: post.permalink,
    title: post.meta.title ?? post.title,
    description: post.meta.description ?? post.description,
    image: post.cover,
    type: "article",
  });
}

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }));
}
