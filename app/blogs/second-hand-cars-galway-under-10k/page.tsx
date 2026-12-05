import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("second-hand-cars-galway-under-10k");

export default function Page() {
  return <BlogPostPage slug="second-hand-cars-galway-under-10k" />;
}