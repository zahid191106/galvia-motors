import type { Metadata } from "next";
import BlogListingPage from "@/components/blog/BlogListingPage";

export const metadata: Metadata = {
  title: "The Galvia Motors Blog | Car Buying Advice",
  description:
    "Practical advice for choosing, buying and enjoying your next used car in Galway and across Ireland.",
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogsPage() {
  return <BlogListingPage />;
}