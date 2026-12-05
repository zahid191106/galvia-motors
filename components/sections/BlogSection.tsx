"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blogs";

// Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function BlogSection() {
  return (
    <section className="py-12 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Row */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Latest from <span className="text-red-600">Our Blog</span> 
          </h2>

          <Link
            href="/blogs"
            className="group flex items-center space-x-1.5 text-base font-semibold text-red-600 hover:text-red-700 transition-colors"
          >
            <span>View all posts</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={cardVariants}>
              <Link
                href={`/blogs/${post.slug}`}
                className="group bg-white rounded-2xl border border-slate-100/90 shadow-sm hover:shadow-md hover:border-red-200/80 transition-all duration-300 transform hover:-translate-y-1 flex items-stretch overflow-hidden h-full min-h-35"
              >
                {/* Left Side: Square / Fixed Aspect Image */}
                <div className="relative w-36 sm:w-40 shrink-0 bg-slate-100 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 640px) 140px, 160px"
                  />
                </div>

                {/* Right Side: Content Area */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 bg-white">
                  <div>
                    {/* Teal Category Pill */}
                    <span className="inline-block px-2.5 pt-0.5 rounded-full text-sm font-semibold text-red-600 bg-red-100 border border-red-100/80 mb-2">
                      {post.category}
                    </span>

                    {/* Blog Title */}
                    <h3 className="text-sm sm:text-lg font-bold text-[#0F172A] leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* <p className="text-sm text-[#0F172A] leading-snug transition-colors line-clamp-2">
                      {post.excerpt}
                    </p> */}
                  </div>

                  {/* Metadata & Action Arrow Footer */}
                  <div className="flex items-center justify-between mt-3 pt-2">
                    <p className="text-sm font-medium text-slate-600">
                      {post.date} <span className="mx-1">•</span> {post.readTime}
                    </p>

                    <div className="text-red-600 group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}