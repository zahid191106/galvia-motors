import type { Metadata } from "next";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { createBlogMetadata } from "@/lib/blogs";

export const metadata: Metadata = createBlogMetadata("cars-for-irish-weather-galway");

export default function Page() {
  return <BlogPostPage slug="cars-for-irish-weather-galway" />;
}