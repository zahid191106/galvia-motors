"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ShieldCheck, PlayCircle, Handshake, BadgeEuro } from "lucide-react";

const badges = [
  {
    icon: ShieldCheck,
    title: 'Quality Checked',
    subtitle: 'Inspected cars',
  },
  {
    icon: BadgeEuro,
    title: 'Best Prices',
    subtitle: 'Fair & transparent',
  },
  {
    icon: Handshake,
    title: 'Trusted Dealers',
    subtitle: 'Local & reliable',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

interface HeroContentProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
}

export default function HeroContent({
  titleLine1 = "Drive Quality.",
  titleLine2 = "Live Better.",
  subtitle = "Carefully inspected used cars at fair prices across Galway & Ireland.",
}: HeroContentProps) {
  return (
    <div className="max-w-2xl text-white space-y-6">
      {/* Trust Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-base font-medium text-slate-200"
      >
        <ShieldCheck className="w-6 h-6 text-red-600" />
        <span>Trusted across Ireland for 10+ Years</span>
      </motion.div>

      {/* Main Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="space-y-1"
      >
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
          <span className="block text-white">{titleLine1}</span>
          <span className="block text-red-600">{titleLine2}</span>
        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed"
      >
        {subtitle}
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap items-center gap-4 pt-2"
      >
        <Link
          href="/cars"
          className="bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-red-500/30 active:scale-[0.98]"
        >
          Explore Cars
        </Link>
        <button
          type="button"
          className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md px-6 py-3.5 rounded-xl font-medium text-lg transition-all active:scale-[0.98]"
        >
          <PlayCircle className="w-6 h-6 text-red-600" />
          <span>How It Works</span>
        </button>
      </motion.div>

      {/* Badges Section */}
      <motion.div
        className="max-w-5xl mx-auto hidden lg:flex flex-col lg:flex-row lg:items-center gap-4 pt-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {badges.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={index}
              variants={badgeVariants}
              whileHover={{ scale: 1.02 }}
              className="w-full sm:w-auto min-w-60 flex items-center gap-3 px-6 py-4 rounded-xl bg-white/85 backdrop-blur-md border border-white/60 shadow-lg shadow-black/5"
            >
              <div className="flex items-center justify-center text-red-600 shrink-0">
                <IconComponent className="w-10 h-10 stroke-[1.75]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-bold text-slate-900 leading-tight">
                  {item.title}
                </span>
                <span className="text-sm sm:text-base text-slate-600 font-medium leading-snug">
                  {item.subtitle}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}