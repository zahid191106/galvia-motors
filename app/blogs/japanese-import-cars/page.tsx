import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("japanese-import-cars");

export default function Page() {
  return <BlogPostPage slug="japanese-import-cars" />;
}