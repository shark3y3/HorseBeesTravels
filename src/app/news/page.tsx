import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { getPosts } from "@/lib/content";

const PAGE_SIZE = 10;
const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

type NewsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "News & insights | HorseBees",
    description: "Travel notes, ideas, and inspiration from HorseBees.",
  };
}

function getPageNumber(pageParam: string | string[] | undefined) {
  const value = Array.isArray(pageParam) ? pageParam[0] : pageParam;
  if (!value || !/^[1-9]\d*$/.test(value)) return 1;

  const page = Number(value);
  return Number.isSafeInteger(page) && page <= Math.floor(Number.MAX_SAFE_INTEGER / PAGE_SIZE)
    ? page
    : 1;
}

async function NewsListing({ searchParams }: NewsPageProps) {
  const { page: pageParam } = await searchParams;
  const page = getPageNumber(pageParam);
  const rows = await getPosts({ limit: PAGE_SIZE + 1, offset: (page - 1) * PAGE_SIZE });
  const posts = rows.slice(0, PAGE_SIZE);
  const hasNextPage = rows.length > PAGE_SIZE;

  return (
    <NavbarThemeSection
      aria-labelledby="news-page-heading"
      className="news-section news-page"
      theme="light"
    >
      <div aria-hidden="true" className="news-section__background">
        <SiteImage className="news-section__image" decorative fill name="newsBg" sizes="100vw" />
      </div>
      <div aria-hidden="true" className="news-section__scrim" />
      <div className="news-section__inner">
        <header className="news-section__header">
          <p className="news-section__eyebrow">Notes from the journey</p>
          <h1 id="news-page-heading">News &amp; insights</h1>
        </header>
        {posts.length ? (
          <ul className="news-section__list">
            {posts.map((post) => (
              <li className="news-section__row" key={post.id}>
                <article className="news-section__article">
                  <div className="news-section__copy">
                    <div className="news-section__metadata">
                      <span>{post.category}</span>
                      <time dateTime={post.date}>
                        {dateFormatter.format(new Date(`${post.date}T00:00:00Z`))}
                      </time>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                  </div>
                  <Link className="news-section__link" href={`/news/${post.slug}`}>
                    Read more
                    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
                      <path d="M2.5 8h10m-4-4 4 4-4 4" />
                    </svg>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="news-page__empty">There are no published stories yet.</p>
        )}
        {(page > 1 || hasNextPage) && (
          <nav aria-label="News pagination" className="news-page__pagination">
            {page > 1 ? (
              <Link
                href={page === 2 ? "/news" : `/news?page=${page - 1}`}
                rel="prev"
              >
                Previous
              </Link>
            ) : (
              <span />
            )}
            <span aria-current="page">Page {page}</span>
            {hasNextPage ? (
              <Link href={`/news?page=${page + 1}`} rel="next">
                Next
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
        <Link className="button news-page__cta" href="/plan-your-trip">
          Plan your trip
        </Link>
      </div>
    </NavbarThemeSection>
  );
}

export default function NewsPage({ searchParams }: NewsPageProps) {
  return (
    <Suspense fallback={<ContentSkeleton variant="news-list" />}>
      <NewsListing searchParams={searchParams} />
    </Suspense>
  );
}
