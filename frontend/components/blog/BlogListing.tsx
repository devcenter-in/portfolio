"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Clock3,
  CalendarDays,
  BookOpen,
  X,
} from "lucide-react";

import { blogCategories, BlogPost } from "@/data/blogs";
import { getBlogs } from "@/lib/api/blog.api";
import Loading from "../ui/Loading";

type Category = (typeof blogCategories)[number];

const POSTS_PER_PAGE = 6;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function BlogListing() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [featuredBlog, setFeaturedBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await getBlogs("published");
        if (res) {
          setBlogs(res.data);
          setFeaturedBlog(
            res.data.find((blog: BlogPost) => blog.featured) || res.data[0],
          );
        }
        console.log(res);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [debouncedSearch, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(blogs.length / POSTS_PER_PAGE));

  function selectCategory(category: Category) {
    setActiveCategory(category);
    setCurrentPage(1);
  }

  function updateSearch(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  if (loading) {
    return <Loading fullScreen message="Loading articles..." />;
  }

  return (
    <main className="overflow-hidden bg-white text-neutral-900">
      {/* Hero */}
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-16 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
            The Dev Center Journal
          </p>

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Ideas worth
              <br />
              <span className="text-primary-600">exploring.</span>
            </h1>

            <div className="lg:pb-3">
              <p className="text-lg leading-8 text-neutral-500">
                Practical insights, development tutorials, engineering
                perspectives, and ideas shaping the future of technology.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm text-neutral-500">
                <BookOpen size={18} className="text-primary-600" />
                Knowledge for curious builders.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Featured article
            </p>
            <span className="text-xs text-neutral-400">Editor&apos;s pick</span>
          </div>

          <article className="grid overflow-hidden rounded-3xl border border-neutral-200 lg:grid-cols-2">
            <Link
              href={`/blog/${featuredBlog?.slug}`}
              className="group relative block min-h-70 overflow-hidden bg-neutral-100 sm:min-h-100"
            >
              <Image
                src={
                  featuredBlog?.featuredImagePath || "/images/blog/default.jpg"
                }
                alt={featuredBlog?.title || "Featured article"}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-semibold text-neutral-900">
                Featured
              </span>
            </Link>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">
                {featuredBlog?.category}
              </span>

              <Link href={`/blog/${featuredBlog?.slug}`}>
                <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight transition hover:text-primary-600 sm:text-4xl">
                  {featuredBlog?.title}
                </h2>
              </Link>

              <p className="mt-5 leading-8 text-neutral-500">
                {featuredBlog?.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-neutral-400">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {featuredBlog && formatDate(featuredBlog.publishedAt)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {featuredBlog?.readingMinutes} min read
                </span>
              </div>

              <Link
                href={`/blog/${featuredBlog?.slug}`}
                className="mt-9 inline-flex w-fit items-center gap-3 text-sm font-semibold transition hover:text-primary-600"
              >
                Read article
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Article Listing */}
      <section className="border-y border-neutral-200 bg-neutral-50 px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                Explore the journal
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Latest articles.
              </h2>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="h-12 w-full rounded-full border border-neutral-200 bg-white pl-11 pr-11 text-sm outline-none transition placeholder:text-neutral-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="mt-12 flex flex-wrap gap-2">
            {blogCategories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-neutral-900 text-white"
                      : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Results */}
          <div className="mb-8 mt-10 flex items-center justify-between">
            <p className="text-sm text-neutral-500">
              {blogs.length} {blogs.length === 1 ? "article" : "articles"} found
            </p>

            <span className="hidden text-xs uppercase tracking-widest text-neutral-400 sm:block">
              Dev Center Journal
            </span>
          </div>

          {blogs.length > 0 ? (
            <>
              <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((post) => (
                  <article key={post.slug} className="group">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block"
                      aria-label={`Read ${post.title}`}
                    >
                      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-neutral-200">
                        <Image
                          src={
                            post.featuredImagePath ||
                            featuredBlog?.coverImage ||
                            "/images/blog/default.jpg"
                          }
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">
                          {post.category}
                        </p>

                        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight transition group-hover:text-primary-600 sm:text-2xl">
                          {post.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-neutral-500">
                          {post.excerpt}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-400">
                          <span>{formatDate(post.publishedAt)}</span>
                          <span className="h-1 w-1 rounded-full bg-neutral-300" />
                          <span>{post.readingMinutes} min read</span>
                        </div>

                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                          Read article
                          <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-16 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-sm text-neutral-500">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
                    }
                    className="rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-20 text-center">
              <Search size={30} className="mx-auto text-neutral-400" />

              <h3 className="mt-6 text-2xl font-semibold">
                No articles found.
              </h3>

              <p className="mt-3 text-sm text-neutral-500">
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                  setCurrentPage(1);
                }}
                className="mt-7 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-neutral-950 px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-400">
            Stay curious
          </p>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Keep learning.
                <br />
                Keep building.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-neutral-400">
                Discover practical ideas, development insights, and perspectives
                on modern technology through the DevCenter Journal.
              </p>
            </div>

            <div className="lg:justify-self-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-900 transition hover:bg-primary-500 hover:text-white"
              >
                Connect with DevCenter
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
