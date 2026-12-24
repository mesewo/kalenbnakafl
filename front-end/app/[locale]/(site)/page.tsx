import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  formatDate,
  excerpt,
  type EventItem,
  type HomeSlide,
  type MediaItem,
  type PageResponse,
  type Post,
  type SiteBlock,
} from "@/lib/api";
import { localizedMetadata } from "@/lib/metadata";
import { fetchOptionalSiteContent } from "@/lib/site-content";
import HomeSlider, { type HomeSliderItem } from "@/components/HomeSlider";
import { getSiteBlockText } from "@/lib/site-block-catalog";

export const revalidate = 60;
type Props = { params: Promise<{ locale: "en" | "am" }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return localizedMetadata(locale, "/", t("title"), t("home"));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  const [posts, events, homeSlides, content] = await Promise.all([
    fetchOptionalSiteContent<PageResponse<Post>>("/posts?limit=2", locale),
    fetchOptionalSiteContent<PageResponse<EventItem>>("/events?upcoming=true&limit=3", locale),
    fetchOptionalSiteContent<{ items: HomeSlide[] }>("/site/home-slides", locale),
    fetchOptionalSiteContent<{ items: SiteBlock[] }>("/site/blocks?page=home", locale),
  ]);
  const block = (key: string, defaultKey: string) =>
    getSiteBlockText(content?.items, key, t(defaultKey));
  const slides: HomeSliderItem[] = (
    await Promise.all(
      (homeSlides?.items ?? []).map(async (slide) => {
        const media = await fetchOptionalSiteContent<MediaItem>(`/media/${slide.media_id}`, locale);
        return media ? { id: slide.id, media, caption: slide.caption, link: slide.link } : null;
      }),
    )
  ).filter((slide): slide is HomeSliderItem => slide !== null);

  const news = posts?.items ?? [];
  const upcomingEvents = events?.items ?? [];

  return (
    <main id="main-content">
      <HomeSlider
        slides={slides}
        eyebrow={block("hero_eyebrow", "eyebrow")}
        headline={block("hero_title", "title")}
        intro={block("hero_intro", "intro")}
      />

      <section className="section home-events">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow site-block-text">{block("coming_eyebrow", "coming")}</span>
              <h2 className="site-block-text">{block("coming_title", "join")}</h2>
            </div>
            <Link className="text-link" href="/events">
              {t("allEvents")}
            </Link>
          </div>
          {upcomingEvents.length > 0 ? (
            <div className="home-event-list">
              {upcomingEvents.map((event) => (
                <article className="home-event-row" key={event.id}>
                  <time className="home-event-date" dateTime={event.event_date}>
                    {formatDate(event.event_date, true, locale)}
                  </time>
                  <div className="home-event-copy">
                    <h3>{event.title}</h3>
                    {event.fallback && <small>{common("fallback")}</small>}
                    <p>{excerpt(event.description, 130)}</p>
                  </div>
                  <Link className="text-link" href={`/events/${event.id}`}>
                    {t("ask")}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="compact-empty site-block-text">
              {block("no_events_text", "noEvents")} <Link href="/contact">{t("message")}</Link>
            </p>
          )}
        </div>
      </section>

      <section className="section home-work">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow site-block-text">{block("how_eyebrow", "how")}</span>
              <h2 className="site-block-text">{block("how_title", "useful")}</h2>
            </div>
            <p className="site-block-text">{block("how_intro", "howText")}</p>
          </div>
          <div className="home-work-columns">
            {(["connect", "learn", "act"] as const).map((key) => (
              <article key={key}>
                <h3 className="site-block-text">{block(`${key}_title`, key)}</h3>
                <p className="site-block-text">{block(`${key}_text`, `${key}Text`)}</p>
              </article>
            ))}
          </div>
          <ul className="home-principles" aria-label={t("principles")}>
            {[
              block("stat_people", "people"),
              block("stat_ways", "ways"),
              block("stat_ideas", "ideas"),
              block("stat_progress", "progress"),
            ].map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-news">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow site-block-text">{block("stories_eyebrow", "stories")}</span>
              <h2 className="site-block-text">{block("stories_title", "storiesTitle")}</h2>
            </div>
            <Link className="text-link" href="/blog">
              {t("allNews")}
            </Link>
          </div>
          {news.length > 0 ? (
            <div className="home-news-grid">
              {news.map((post, index) => (
                <article
                  className={index === 0 ? "home-story home-story-large" : "home-story"}
                  key={post.id}
                >
                  <span className="meta">{t("communityNote")}</span>
                  <h3>{post.title}</h3>
                  {post.fallback && <small>{common("fallback")}</small>}
                  <p>{excerpt(post.content, index === 0 ? 220 : 140)}</p>
                  <Link href={`/blog/${post.slug}`} className="text-link">
                    {t("readStory")}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="compact-empty site-block-text">
              {block("no_posts_text", "noPosts")} <Link href="/blog">{t("allNews")}</Link>
            </p>
          )}
        </div>
      </section>

      <section className="section home-invitation">
        <div className="container">
          <h2 className="site-block-text">{block("cta_title", "cta")}</h2>
          <div className="hero-actions">
            <Link href="/volunteer" className="btn btn-primary">
              {t("help")}
            </Link>
            <Link href="/contact" className="btn btn-outline">
              {t("conversation")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
