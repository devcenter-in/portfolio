import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogListing from "@/components/blog/BlogListing";

export const metadata: Metadata = {
  title: "Dev Center Journal | Development & Technology Insights",
  description:
    "Explore web development tutorials, frontend and backend engineering, AI, mobile development, and practical technology insights.",
  openGraph: {
    title: "DevCenter Journal",
    description:
      "Ideas, tutorials, and insights for modern software development.",
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogListing />
      <Footer />
    </>
  );
}
