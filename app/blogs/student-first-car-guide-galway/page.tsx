import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("student-first-car-guide-galway");

export default function Page() {
  return <BlogPostPage slug="student-first-car-guide-galway" />;
}