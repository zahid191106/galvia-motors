import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("buying-used-car-galway");

export default function Page() {
  return <BlogPostPage slug="buying-used-car-galway" />;
}