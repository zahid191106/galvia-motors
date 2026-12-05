import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("used-suvs-galway-connemara");

export default function Page() {
  return <BlogPostPage slug="used-suvs-galway-connemara" />;
}