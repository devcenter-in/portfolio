const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getBlogs(status?: string) {
  const params = new URLSearchParams();

  if (status) {
    params.set("status", status);
  }

  const res = await fetch(`${API_URL}/api/blog?${params.toString()}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return res.json();
}
