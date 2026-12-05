"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Category Data structure matching the reference image
const categories = [
  {
    id: "hatchback",
    name: "Hatchback",
    count: 124,
    href: "/cars?bodyType=Hatchback",
    // Car vector path tuned for Hatchback silhouette
    image: "/images/hatchback.webp",
  },
  {
    id: "suv",
    name: "SUV",
    count: 98,
    href: "/cars?bodyType=suv",
    image: "/images/suv.webp",
  },
  {
    id: "sedan",
    name: "Sedan",
    count: 76,
    href: "/cars?bodyType=sedan",
    image: "/images/sedan.webp",
  },
  {
    id: "electric",
    name: "Electric",
    count: 35,
    href: "/cars?fuelType=electric",
    image: "/images/electric.webp",
  },
  {
    id: "hybrid",
    name: "Hybrid",
    count: 42,
    href: "/cars?fuelType=hybrid",
    image: "/images/hybrid.webp",
  },
  {
    id: "coupe",
    name: "Coupe",
    count: 18,
    href: "/cars?bodyType=coupe",
    image: "/images/coupe.webp",
  },
  {
    id: "convertible",
    name: "Convertible",
    count: 12,
    href: "/cars?bodyType=convertible",
    image: "/images/convertible.webp",
  },
];


// Framer Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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
      ease: "easeOut",
    },
  },
};

export default function CategorySection() {
  return (
    <section className="py-12 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Row */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Browse by 
            <span className="text-red-600"> Category</span>
          </h2>

          <Link
            href="/cars"
            className="group flex items-center space-x-1.5 text-base font-semibold text-red-600 hover:text-red-700 transition-colors"
          >
            <span>View all categories</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Animated Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={cardVariants} animate="active">
              <Link
                href={cat.href}
                className="group flex flex-col items-center justify-center p-5 bg-white rounded-2xl border border-slate-100/90 shadow-sm hover:shadow-md hover:border-red-600 transition-all duration-300 transform hover:-translate-y-1 h-full text-center"
              >
                {/* SVG Vector Icon Container */}
                <div className="mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <img src={cat.image} alt={cat.name} />
                </div>

                {/* Category Name */}
                <span className="text-base font-bold text-slate-800 group-hover:text-red-600 transition-colors">
                  {cat.name}
                </span>

                {/* Listing Count Badge */}
                <span className="text-sm font-medium text-slate-400 mt-1">
                  ({cat.count})
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}