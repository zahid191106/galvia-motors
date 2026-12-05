import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("how-to-buy-car");

export default function Page() {
  return <BlogPostPage slug="how-to-buy-car" />;
}