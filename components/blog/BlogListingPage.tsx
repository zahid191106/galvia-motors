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
      <Header solid sticky />
      <main className="flex-1 bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="mb-3 text-base font-bold uppercase tracking-[0.18em] text-maroon">
              The Galvia Motors Journal
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              The road ahead,{" "}
              <span className="text-maroon">made clearer.</span>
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
            className="group block overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-red-200 hover:shadow-lg lg:grid lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[24rem]">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <span className="w-fit rounded-full border border-red-100 bg-red-50 px-3 py-1 text-sm font-semibold text-maroon">
                {featuredPost.category}
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#0F172A] transition-colors group-hover:text-maroon sm:text-3xl">
                {featuredPost.title}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {featuredPost.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-base font-medium text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-maroon" />
                  {featuredPost.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-maroon" />
                  {featuredPost.readTime}
                </span>
              </div>
              <span className="mt-8 inline-flex w-fit items-center gap-2 font-bold text-maroon">
                Read the article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="mb-7 mt-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-base font-bold uppercase tracking-[0.16em] text-maroon">
                More from the blog
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Advice for every mile
              </h2>
            </div>
            <p className="text-base font-medium text-slate-500">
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
                  aria-label={`Read ${post.title}`}
                  className="relative block aspect-[16/10] overflow-hidden"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded-full border border-red-100 bg-red-50 px-3 py-1 text-sm font-semibold text-maroon">
                    {post.category}
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-maroon">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-base leading-6 text-slate-600">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-medium text-slate-500">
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
