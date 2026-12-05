import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("best-commuter-cars-galway");

export default function Page() {
  return <BlogPostPage slug="best-commuter-cars-galway" />;
}