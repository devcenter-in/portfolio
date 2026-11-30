import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  BookOpen,
  ChevronRight,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { BlogPost } from "@/data/blogs";
import { getBlogBySlug } from "@/lib/api/blog-by-slug.api";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://devcenter.com";

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

export default function BlogArticlePage({ params }: BlogPageProps) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<BlogArticleFallback />}>
        <BlogArticleContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

function BlogArticleFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading article"
      className="overflow-hidden bg-white text-neutral-900"
    >
      <header className="px-5 pb-14 pt-32 sm:px-8 lg:px-16 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-5xl">
          <div className="h-4 w-32 animate-pulse rounded bg-neutral-200" />
          <div className="mt-10 h-12 max-w-3xl animate-pulse rounded bg-neutral-200 sm:h-16" />
          <div className="mt-7 h-6 max-w-2xl animate-pulse rounded bg-neutral-100" />
        </div>
      </header>
      <section className="px-5 sm:px-8 lg:px-16">
        <div className="mx-auto aspect-video max-w-7xl animate-pulse rounded-2xl bg-neutral-100 sm:rounded-3xl" />
      </section>
      <section className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="h-64 animate-pulse rounded-2xl bg-neutral-50" />
        </div>
      </section>
    </main>
  );
}

async function BlogArticleContent({ params }: BlogPageProps) {
  const { slug } = await params;

  const article: BlogPost = await getBlogBySlug(slug);
  console.log("article", article);

  if (!article) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImagePath,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "DevCenter",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.canonicalUrl,
    },
  };

  return (
    <main className="overflow-hidden bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Article Header */}
      <header className="px-5 pb-14 pt-32 sm:px-8 lg:px-16 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/blog"
            className="mb-12 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-900"
          >
            <ArrowLeft size={16} />
            Back to journal
          </Link>

          <div className="mb-7">
            <Link
              href="/blog"
              className="inline-flex rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-600 transition hover:bg-primary-100"
            >
              {article.category}
            </Link>
          </div>

          <h1 className="max-w-5xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            {article.title}
            <span className="text-primary-600">.</span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-500 sm:text-xl">
            {article.excerpt}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-neutral-200 py-6">
            <div>
              <p className="text-xs text-neutral-400">Written by</p>
              <p className="mt-1 text-sm font-semibold">
                {article.author || "Aslam Parvej"}
              </p>
            </div>

            <div>
              <p className="text-xs text-neutral-400">Published</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                <CalendarDays size={15} className="text-primary-600" />
                {formatDate(article.publishedAt)}
              </p>
            </div>

            <div>
              <p className="text-xs text-neutral-400">Reading time</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                <Clock3 size={15} className="text-primary-600" />
                {article.readingMinutes}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <section className="px-5 sm:px-8 lg:px-16">
        <div className="relative mx-auto aspect-video max-w-7xl overflow-hidden rounded-2xl bg-neutral-100 sm:rounded-3xl">
          <Image
            src={article.featuredImagePath || "/images/blog/default.jpg"}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Article Body */}
          <article className="mx-auto max-w-190">
            <div
              dangerouslySetInnerHTML={{ __html: article.html }}
              className="article-content"
            />

           
            {/* Tags */}
            <div className="mt-10 border-b border-neutral-200 pb-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Topics
              </p>

              <div className="flex flex-wrap gap-2">
                {article.keywords.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="flex flex-wrap items-center justify-between gap-5 py-8">
              <p className="text-sm font-semibold">Share this article</p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(article.canonicalUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-semibold transition hover:border-primary-300 hover:text-primary-600"
                >
                  LinkedIn
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(article.canonicalUrl)}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-semibold transition hover:border-primary-300 hover:text-primary-600"
                >
                  X / Twitter
                </a>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${article.canonicalUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-200 px-4 py-2.5 text-xs font-semibold transition hover:border-primary-300 hover:text-primary-600"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Related Articles */}
      {/* {relatedPosts.length > 0 && (
          <section className="border-t border-neutral-200 bg-neutral-50 px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                    Keep exploring
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Related articles.
                  </h2>
                </div>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-primary-600"
                >
                  View all articles
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <article key={relatedPost.slug} className="group">
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="block"
                    >
                      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-neutral-200">
                        <Image
                          src={relatedPost.coverImage}
                          alt={relatedPost.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-primary-600">
                        {relatedPost.category}
                      </p>

                      <h3 className="mt-3 text-xl font-semibold leading-snug transition group-hover:text-primary-600">
                        {relatedPost.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-7 text-neutral-500">
                        {relatedPost.excerpt}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                        Read article
                        <ChevronRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )} */}

      {/* Article CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl rounded-3xl bg-neutral-950 px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-400">
            Built with purpose
          </p>

          <div className="mt-7 flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Have a digital product in mind?
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-neutral-400">
                Explore how DevCenter can help turn your idea into a useful
                digital solution.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-900 transition hover:bg-primary-500 hover:text-white"
            >
              Discuss your project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
