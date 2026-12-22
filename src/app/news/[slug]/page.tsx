import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { getAllPostSlugs, getPostBySlug } from "@/lib/content";
import { getSiteMediaUrl } from "@/lib/content/media";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export async function generateStaticParams() {
  return getAllPostSlugs();
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const coverUrl = getSiteMediaUrl(post.coverPath);

  return {
    title: `${post.title} | HorseBees`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      ...(coverUrl ? { images: [coverUrl] } : {}),
    },
  };
}

async function PostContent({ params }: PostPageProps) {
  const { slug } = await params;
  const [post, slugs] = await Promise.all([getPostBySlug(slug), getAllPostSlugs()]);
  if (!post) notFound();

  const currentIndex = slugs.findIndex((item) => item.slug === post.slug);
  const newerPost = currentIndex > 0 ? slugs[currentIndex - 1] : null;
  const olderPost = currentIndex >= 0 ? (slugs[currentIndex + 1] ?? null) : null;
  const coverUrl = getSiteMediaUrl(post.coverPath);
  const paragraphs = post.body
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <NavbarThemeSection
      aria-labelledby="post-heading"
      className="article-page"
      theme="dark"
    >
      <article className="article-page__inner">
        <header className="article-page__header">
          <Link className="article-page__back" href="/news">
            <span aria-hidden="true">←</span> Back to news
          </Link>
          <p className="article-page__category">{post.category}</p>
          <h1 id="post-heading">{post.title}</h1>
          <time dateTime={post.date}>
            {dateFormatter.format(new Date(`${post.date}T00:00:00Z`))}
          </time>
        </header>
        {coverUrl ? (
          <div className="article-page__cover">
            <Image
              alt={post.title}
              fill
              priority
              sizes="(max-width: 100rem) 100vw, 100rem"
              src={coverUrl}
            />
          </div>
        ) : null}
        <div className="article-page__body">
          {paragraphs.map((paragraph, index) => (
            <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
          ))}
        </div>
        <Link className="button article-page__cta" href="/plan-your-trip">
          Plan your trip
        </Link>
        <nav aria-label="More stories" className="article-page__navigation">
          {olderPost ? (
            <Link href={`/news/${olderPost.slug}`} rel="prev">
              <span>Previous story</span>
            </Link>
          ) : (
            <span />
          )}
          {newerPost ? (
            <Link href={`/news/${newerPost.slug}`} rel="next">
              <span>Next story</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </NavbarThemeSection>
  );
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <Suspense fallback={<ContentSkeleton variant="article" />}>
      <PostContent params={params} />
    </Suspense>
  );
}
