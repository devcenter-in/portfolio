import Link from "next/link";
import { ArrowUpRight, Compass, Home, Search } from "lucide-react";
import Image from "next/image";
import { cacheLife } from "next/dist/server/use-cache/cache-life";

export default function NotFound() {
  const year = getCurrentYear();
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAFAFA] px-6 py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-100/50 blur-[100px]" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb33_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb33_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Brand */}
        <Link
          href="/"
          className="mb-16 inline-flex items-center gap-2"
          aria-label="DevCenter homepage"
        >
          <Image
            src="/logo-full.png"
            alt="Dev Center Logo"
            width={250}
            height={100}
          />
        </Link>

        {/* Error illustration */}
        <div className="relative mx-auto mb-8 flex h-48 w-64 items-center justify-center sm:h-56 sm:w-80">
          <span className="select-none text-[150px] font-black leading-none tracking-tighter text-[#171717] sm:text-[190px]">
            404
          </span>
          <div className="absolute right-5 top-0 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-600/20 sm:right-10 sm:h-16 sm:w-16">
            <Compass size={30} strokeWidth={1.5} />
          </div>
          <div className="absolute bottom-2 left-4 h-4 w-4 rounded-full bg-primary-400 sm:left-10" />
          <div className="absolute bottom-8 right-2 h-3 w-3 rounded-full bg-amber-400" />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-700">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
            Error 404
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl md:text-6xl">
            Lost in the
            <span className="block text-primary-600">digital space?</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-8 text-gray-500 sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist, may have been
            moved, or is temporarily unavailable. Let&apos;s get you back on
            track.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-primary-600 sm:w-auto"
            >
              <Home size={17} />
              Back to homepage
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-4 text-sm font-semibold text-[#171717] transition-all hover:border-primary-200 hover:bg-primary-50 sm:w-auto"
            >
              <Search size={17} />
              Contact support
            </Link>
          </div>

          {/* Footer navigation */}
          <div className="mt-16 border-t border-gray-200 pt-7">
            <p className="text-sm text-gray-400">
              Maybe these links will help you find your way.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-gray-600">
              <Link
                href="/services"
                className="transition-colors hover:text-primary-600"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-primary-600"
              >
                About us
              </Link>
              <Link
                href="/projects"
                className="transition-colors hover:text-primary-600"
              >
                Our work
              </Link>
              <Link
                href="/blog"
                className="transition-colors hover:text-primary-600"
              >
                Blog
              </Link>
            </div>

            <p className="mt-10 text-xs text-gray-400">
              © {year} DevCenter. We Build. You Grow.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}
