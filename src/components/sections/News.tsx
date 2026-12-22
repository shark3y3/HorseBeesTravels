import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import type { NewsPost } from "@/lib/data/news";
import { NavbarThemeSection } from "./NavbarThemeSection";
import { NewsMotion } from "./NewsMotion";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function News({ posts }: { posts: readonly NewsPost[] }) {
  return (
    <NavbarThemeSection
      aria-labelledby="news-heading"
      className="news-section"
      id="news"
      theme="light"
    >
      <div aria-hidden="true" className="news-section__background">
        <SiteImage className="news-section__image" decorative fill name="newsBg" sizes="100vw" />
      </div>
      <div aria-hidden="true" className="news-section__scrim" />
      <NewsMotion>
        <header className="news-section__header">
          <p className="news-section__eyebrow">Notes from the journey</p>
          <h2 id="news-heading">News &amp; insights</h2>
        </header>
        <ul className="news-section__list">
          {posts.map((post) => (
            <li className="news-section__row" data-news-row key={post.id}>
              <article className="news-section__article">
                <div className="news-section__copy">
                  <div className="news-section__metadata">
                    <span>{post.category}</span>
                    <time dateTime={post.date}>
                      {dateFormatter.format(new Date(`${post.date}T00:00:00Z`))}
                    </time>
                  </div>
                  <h3>{post.title}</h3>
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
      </NewsMotion>
    </NavbarThemeSection>
  );
}
