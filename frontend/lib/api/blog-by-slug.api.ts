"use cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getBlogBySlug(slug: string) {
  const res = await fetch(`${API_URL}/api/blog/${slug}`);
  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }
  const response = await res.json();
  return response.data;
}
