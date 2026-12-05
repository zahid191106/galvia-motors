import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { blogPosts } from "@/lib/blogs";

export default function BlogListingPage() {
  const [featuredPost, ...otherPosts] = blogPosts;

  return (
    <>
      <Header solid />
      <main className="flex-1 bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-600">
              The Galvia Motors Journal
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              The road ahead,{" "}
              <span className="text-red-600">made clearer.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Straightforward advice for choosing, buying and enjoying your
              next car in Galway and beyond.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            href={`/blogs/${featuredPost.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-red-200 hover:shadow-lg lg:grid-cols-2"
          >
            <div className="relative min-h-64 bg-slate-200 sm:min-h-80 lg:min-h-100">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-red-600 shadow-sm">
                Editor&apos;s pick
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <span className="w-fit rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                {featuredPost.category}
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#0F172A] transition-colors group-hover:text-red-600 sm:text-3xl">
                {featuredPost.title}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {featuredPost.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-red-600" />
                  {featuredPost.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-red-600" />
                  {featuredPost.readTime}
                </span>
              </div>
              <span className="mt-8 inline-flex w-fit items-center gap-2 font-bold text-red-600">
                Read the article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="mb-7 mt-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-red-600">
                More from the blog
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Advice for every mile
              </h2>
            </div>
            <p className="text-sm font-medium text-slate-500">
              {blogPosts.length} helpful reads
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherPosts.map((post) => (
              <article
                key={post.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
              >
                <Link
                  href={`/blogs/${post.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-slate-200"
                  aria-label={`Read ${post.title}`}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                    {post.category}
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-red-600">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
