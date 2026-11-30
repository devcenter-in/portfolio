export type BlogCategory =
  | "Web Development"
  | "Frontend"
  | "Backend"
  | "AI & Technology"
  | "Mobile Development"
  | "Engineering";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingMinutes: string;
  coverImage: string;
  author: string;
  featured?: boolean;
  featuredImagePath?: string | undefined;
  canonicalUrl: string;
  html: string;
  keywords: string[];
};

export const blogCategories = [
  "All",
  "Web Development",
  "Frontend",
  "Backend",
  "AI & Technology",
  "Mobile Development",
  "Engineering",
] as const;
