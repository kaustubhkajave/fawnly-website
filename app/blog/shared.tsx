import type { ReactNode } from "react";
import { AppStoreButton } from "../components/AppStoreButton";
import { BlogArticleCard } from "../components/BlogArticleCard";
import { blogPostsBySlug, type BlogPost } from "../content/blogPosts";
import { SITE_URL } from "../content/site";

type CalloutProps = { post: BlogPost; final?: boolean; eyebrow?: string; title?: string; body?: string };

export function DownloadCallout({ post, final = false, eyebrow = "Walk gently. Track beautifully.", title, body }: CalloutProps) {
  return (
    <aside className={"blog-cta" + (final ? " blog-cta-final" : "")} aria-label="Download Fawnly">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title ? title : final ? "Make your daily steps feel more personal." : "Want a calmer view of your steps?"}</h2>
        <p>{body ? body : final
          ? "Fawnly turns Apple Health activity into a beautiful daily rhythm with goals, history, widgets, themes, and thoughtful sharing."
          : "Fawnly gives your Apple Health steps a focused home with daily goals, clear progress, and a design made for everyday walking."}</p>
      </div>
      <AppStoreButton campaign={post.campaign} />
    </aside>
  );
}

export function BlogStructuredData({ post }: { post: BlogPost }) {
  const canonical = SITE_URL + "/blog/" + post.slug + "/";
  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [SITE_URL + post.socialImage, SITE_URL + post.image],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: "en",
    keywords: post.tags.join(", "),
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      "@id": SITE_URL + "/#organization",
      name: "Fawnly",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: SITE_URL + "/images/app-icon.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog/" },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
    </>
  );
}

export function RelatedPosts({ post }: { post: BlogPost }) {
  const related = post.related.map((slug) => blogPostsBySlug[slug]);

  return (
    <section className="post blog-post related-posts" aria-labelledby="related-posts-title">
      <h2 id="related-posts-title" className="eyebrow">Keep reading</h2>
      <div className="blog-grid">{related.map((post) => <BlogArticleCard key={post.slug} post={post} />)}</div>
    </section>
  );
}

export function PostDate({ post }: { post: BlogPost }) {
  if (post.dateModified === post.datePublished) return <time dateTime={post.datePublished}>{post.displayDate}</time>;
  const updated = new Date(post.dateModified).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return <time dateTime={post.dateModified}>Updated {updated}</time>;
}

// Everything around an article's body: breadcrumb, title, short answer, closing download and related posts.
export function ArticleShell({ post, crumb, minutes, deck, answer, children }: { post: BlogPost; crumb: string; minutes: number; deck: string; answer: ReactNode; children: ReactNode }) {
  return (
    <>
      <main className="page">
        <article className="post blog-post">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span>
          </nav>
          <div className="post-meta">
            <span>By {post.author}</span><span aria-hidden="true">&middot;</span><PostDate post={post} /><span aria-hidden="true">&middot;</span><span>{minutes} min read</span>
          </div>
          <h1 className="display post-title">{post.title}</h1>
          <p className="post-deck">{deck}</p>
          <div className="quick-answer">
            <span className="eyebrow">The short answer</span>
            <p>{answer}</p>
          </div>
          {children}
          <DownloadCallout post={post} final />
        </article>
        <RelatedPosts post={post} />
      </main>
      <BlogStructuredData post={post} />
    </>
  );
}
