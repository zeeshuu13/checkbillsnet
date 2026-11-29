import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { BlogArticleJsonLd } from "@/components/seo/BlogArticleJsonLd";
import { BLOG_POSTS, getPostBySlug } from "@/lib/content/blogPosts";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article" };
  const base = getSiteUrl();
  return {
    title: post.title,
    description: post.description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/blog/${post.slug}`, hasUrdu: false }),
    ...publicIndexOgTwitter(`/blog/${post.slug}`, post.title, post.description, "article"),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="blog-post">
      <BlogArticleJsonLd
        path={`/blog/${post.slug}`}
        headline={post.title}
        description={post.description}
        datePublished={post.date}
        keywords={post.keywords}
        image={post.heroImage?.src}
        mentionEntityIds={["pitc", "nepra", "wapda", "fpa", "slab-rates", "reference-number", "duplicate-bill"]}
      />
      <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb__list">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/blog">Guides</Link></li>
          <li aria-current="page">{post.title}</li>
        </ol>
      </nav>

      <header className="blog-post__header">
        <h1 className="blog-post__title">{post.title}</h1>
        <time className="blog-post__date" dateTime={post.date}>{post.date}</time>
        <p className="blog-post__deck">{post.description}</p>
      </header>

      {post.heroImage && (
        <div className="blog-post__hero">
          <Image
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            width={1200}
            height={630}
            className="blog-post__hero-img"
            sizes="(max-width: 900px) 100vw, 900px"
            priority
          />
        </div>
      )}

      <div className="blog-post__body">
        {post.sections.map((section, i) => {
          const midPoint = Math.floor(post.sections.length / 2);
          return (
            <Fragment key={i}>
              <div>
                {section.heading && section.headingLevel === "h3" ? (
                  <h3 className="blog-post__h3">{section.heading}</h3>
                ) : section.heading ? (
                  <h2 className="blog-post__h2">{section.heading}</h2>
                ) : null}
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="blog-post__p">{p}</p>
                ))}
                {section.listItems && section.listItems.length > 0 && (
                  <ul className="blog-post__ul">
                    {section.listItems.map((item, k) => (
                      <li key={k}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.image && (
                  <figure className="blog-post__figure">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={800}
                      height={500}
                      className="blog-post__figure-img"
                      sizes="(max-width: 800px) 100vw, 800px"
                    />
                    {section.image.caption && (
                      <figcaption className="blog-post__figcaption">{section.image.caption}</figcaption>
                    )}
                  </figure>
                )}
              </div>
              {i === midPoint ? (
                <AdSenseSlot slot="5591632121" format="inArticle" />
              ) : null}
            </Fragment>
          );
        })}
      </div>


      {post.ctaText && (
        <div className="blog-post__cta">
          <p className="blog-post__cta-title">{post.ctaText}</p>
          <Link href="/#bill-search" className="blog-post__cta-link">
            Check Bill Now →
          </Link>
        </div>
      )}

      <AdSenseSlot slot="3337003876" />

      <BillCheckInterlinkBand />

      <footer className="blog-post__footer">
        <p className="blog-post__related">
          <strong>Read more:</strong>{" "}
          {otherPosts.map((p, i) => (
            <span key={p.slug}>
              {i > 0 && " · "}
              <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </span>
          ))}
        </p>
        <p className="blog-post__related" style={{ marginTop: "0.75rem" }}>
          <Link href="/blog">All guides</Link>
          {" · "}
          <Link href="/#bill-search">Check a bill</Link>
          {" · "}
          <Link href="/about">About</Link>
        </p>
      </footer>
    </article>
  );
}
