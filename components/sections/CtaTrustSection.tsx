"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  Car,
  FileCheck,
  ShieldCheck,
  Banknote,
  BadgeCheck,
} from "lucide-react";

// Data matching the exact screenshot items
const trustItems = [
  {
    id: "cars",
    title: "120+ Quality Cars",
    description: "Wide range of quality used cars in stock",
    icon: Car,
  },
  {
    id: "history",
    title: "History Checked",
    description: "Every car comes with a full history check",
    icon: FileCheck,
  },
  {
    id: "warranty",
    title: "Warranty & Peace",
    description: "Up to 12 months warranty on selected cars",
    icon: ShieldCheck,
  },
  {
    id: "finance",
    title: "Easy Financing",
    description: "Flexible finance options to suit your budget",
    icon: Banknote,
  },
  {
    id: "trusted",
    title: "Trusted by Hundreds",
    description: "Hundreds of happy customers across Ireland",
    icon: BadgeCheck,
  },
];

// Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

export default function CtaTrustSection() {
  return (
    <section className="py-6 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Soft Grey Container Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm"
        >
          {/* 5-Column Responsive Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-0 lg:divide-x divide-slate-200/80">
            {trustItems.map((item) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className="flex items-center space-x-3.5 lg:justify-center lg:px-4 group"
                >
                  {/* Circular Icon Badge */}
                  <div className="w-14 h-14 rounded-full bg-white border border-emerald-100 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-8 h-8 stroke-[2.2]" />
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-sm sm:text-lg font-bold text-[#0F172A] group-hover:text-red-600 transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm font-normal text-slate-500 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </motion.div>

      </div>
    </section>
  );
}