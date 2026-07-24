import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/content/blogPosts";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { BlogIndexItemListJsonLd } from "@/components/seo/BlogIndexItemListJsonLd";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Electricity Bill Guides & Articles — Pakistan";
const PAGE_DESC =
  "Expert guides on Pakistani electricity bills: how to check online, reduce your bill, understand FPA, peak hours, payment methods, and more.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/blog` },
  ...publicIndexOgTwitter("/blog", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

const CARD_IMAGES = [
  HOME_IMAGES.featureBill,
  HOME_IMAGES.featureMobile,
  HOME_IMAGES.featureSecure,
  HOME_IMAGES.howItWorks,
  HOME_IMAGES.companies,
  HOME_IMAGES.guides,
] as const;

export default function BlogIndexPage() {
  const sorted = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const itemListPosts = sorted.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
  }));

  return (
    <>
      <PageSeoBlocks
        path="/blog"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Guides & articles", path: "/blog" },
        ]}
        faq={FAQ_LD}
      />
      <BlogIndexItemListJsonLd posts={itemListPosts} />
      <div className="blog-index">
        <header className="blog-index__hero">
          <Image
            src={HOME_IMAGES.guides}
            alt=""
            fill
            className="blog-index__hero-bg"
            sizes="100vw"
            priority
          />
          <div className="blog-index__hero-overlay" aria-hidden />
          <div className="blog-index__hero-inner">
            <p className="blog-index__eyebrow">Knowledge base</p>
            <h1 className="blog-index__title">Electricity bill guides &amp; articles</h1>
            <p className="blog-index__lead">
              Expert guides for Pakistan electricity consumers: check bills online, understand FPA and
              tariff slabs, cut your monthly usage, and pay through JazzCash or Easypaisa—then jump
              back to the{" "}
              <Link href="/#bill-search" style={{ color: "inherit", fontWeight: 800 }}>
                bill checker
              </Link>
              .
            </p>
          </div>
        </header>

        <div className="blog-index__body">
          <div className="blog-index__grid">
            {sorted.map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-index__card">
                <div className="blog-index__card-media">
                  <Image
                    src={post.heroImage?.src ?? CARD_IMAGES[i % CARD_IMAGES.length]}
                    alt=""
                    fill
                    unoptimized={Boolean(post.heroImage)}
                    className="blog-index__card-img"
                    sizes="(max-width:700px) 100vw, 33vw"
                  />
                </div>
                <div className="blog-index__card-body">
                  <h2 className="blog-index__card-title">{post.title}</h2>
                  <time className="blog-index__date" dateTime={post.date}>
                    {post.date}
                  </time>
                  <p className="blog-index__desc">{post.description}</p>
                  <div className="blog-index__kw" aria-label="Topics covered">
                    {post.keywords.slice(0, 4).map((k) => (
                      <span key={k}>{k}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>


          <p className="blog-index__footer">
            <Link href="/#bill-search">Check your electricity bill</Link>
            {" · "}
            <Link href="/mepco-bill-check">MEPCO Bill Check</Link>
            {" · "}
            <Link href="/lesco-bill-check">LESCO Bill Check</Link>
            {" · "}
            <Link href="/about">About CheckBills.net</Link>
          </p>
        </div>
      </div>

      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
