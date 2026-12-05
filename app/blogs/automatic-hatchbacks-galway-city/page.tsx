import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("automatic-hatchbacks-galway-city");

export default function Page() {
  return <BlogPostPage slug="automatic-hatchbacks-galway-city" />;
}