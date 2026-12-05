import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("galway-car-showroom-warranty");

export default function Page() {
  return <BlogPostPage slug="galway-car-showroom-warranty" />;
}