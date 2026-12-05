import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("used-car-finance-galway");

export default function Page() {
  return <BlogPostPage slug="used-car-finance-galway" />;
}