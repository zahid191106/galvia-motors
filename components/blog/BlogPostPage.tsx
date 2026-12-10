import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, Phone } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { blogPosts, getBlogPost, type BlogPost } from "@/lib/blogs";

function BlogArticle({ post }: { post: BlogPost }) {
  const relatedPosts = blogPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3);

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date(post.date).toISOString(),
    author: {
      "@type": "Organization",
      name: "Galvia Motors",
    },
    publisher: {
      "@type": "Organization",
      name: "Galvia Motors",
      url: "https://www.galviamotors.ie",
    },
  };

  return (
    <>
      <Header solid sticky />
      <main className="flex-1 bg-slate-50">
        <div className="container mx-auto px-4 pb-14 pt-7 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-2 text-base text-slate-500"
          >
            <Link href="/" className="transition-colors hover:text-maroon">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blogs"
              className="transition-colors hover:text-maroon"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="max-w-[45vw] truncate font-medium text-slate-700 sm:max-w-none">
              {post.title}
            </span>
          </nav>

          <header className="mx-auto container text-center">
            <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-3 py-1 text-base font-bold text-maroon">
              {post.category}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-maroon sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-base font-medium text-slate-500">
              <span>{post.date}</span>
              <span aria-hidden="true" className="text-slate-300">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4 text-maroon" />
                {post.readTime}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                •
              </span>
              <span>Galvia Motors</span>
            </div>
          </header>

          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mx-auto mt-10 grid container gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-14">
            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm sm:px-9 sm:py-10">
              <p className="border-l-4 border-maroon pl-5 text-lg font-medium leading-8 text-slate-700">
                {post.excerpt}
              </p>
              <div className="mt-9 space-y-9">
                {post.content.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-xl font-extrabold tracking-tight text-maroon sm:text-2xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-8 text-slate-600">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-5 space-y-3 rounded-xl bg-slate-50 p-5 text-base leading-6 text-slate-700 sm:p-6">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-2 w-2 shrink-0 rounded-full bg-maroon"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
              <Link
                href="/blogs"
                className="mt-10 inline-flex items-center gap-2 text-base font-bold text-maroon transition-colors hover:text-maroon"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to all articles
              </Link>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-base font-bold uppercase tracking-[0.14em] text-maroon">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#0F172A]">
                  More helpful reads
                </h2>
                <div className="mt-5 divide-y divide-slate-100">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blogs/${relatedPost.slug}`}
                      className="group flex items-start justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="text-base font-semibold leading-6 text-slate-700 transition-colors group-hover:text-maroon">
                        {relatedPost.title}
                      </span>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-maroon transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#051124] p-6 text-white shadow-sm">
                <p className="text-base font-bold uppercase tracking-[0.14em] text-red-400">
                  Need a hand?
                </p>
                <h2 className="mt-2 text-xl font-extrabold">
                  Let&apos;s find the right car for you.
                </h2>
                <p className="mt-3 text-base leading-6 text-slate-300">
                  Talk with the Galvia Motors team about your next car.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-maroon px-4 py-3 text-base font-bold text-white transition-colors hover:bg-maroon"
                >
                  <Phone className="h-4 w-4" />
                  Contact our team
                </Link>
              </div>
            </aside>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleStructuredData),
          }}
        />
      </main>
      <Footer />
    </>
  );
}

export default function BlogPostPage({ slug }: { slug: string }) {
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
