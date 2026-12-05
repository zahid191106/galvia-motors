"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView, Variants } from "framer-motion";
import { Play, Check, X, Award, Users, Car, Star, Gauge, Handshake, ShieldCheck } from "lucide-react";

// Animated Counter Component for Stats
function AnimatedCounter({ value, duration = 2 }: { value: string; duration?: number }) {
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && !isNaN(numericValue)) {
      let start = 0;
      const end = numericValue;
      const totalMiliseconds = duration * 1000;
      const incrementTime = 30;
      const steps = totalMiliseconds / incrementTime;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue, duration]);

  return (
    <span ref={ref}>
      {isNaN(numericValue) ? value : `${count}${suffix}`}
    </span>
  );
}

// Stats Data
const stats = [
  {
    id: "years",
    value: "10+",
    label: "Years in Business",
    icon: Award,
  },
  {
    id: "customers",
    value: "500+",
    label: "Happy Customers",
    icon: Users,
  },
  {
    id: "stock",
    value: "120+",
    label: "Cars in Stock",
    icon: Car,
  },
  {
    id: "rating",
    value: "4.8/5",
    label: "Customer Rating",
    sublabel: "Google Reviews",
    isRating: true,
    icon: Star,
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'QUALITY YOU CAN TRUST',
    description: 'Every car is carefully inspected for your peace of mind.',
  },
  {
    icon: Users,
    title: 'CUSTOMER FIRST',
    description: 'We put your needs first and support you at every step of the way.',
  },
  {
    icon: Handshake,
    title: 'TRANSPARENT DEALS',
    description: 'No hidden surprises. Just honest prices and clear information.',
  },
  {
    icon: Gauge,
    title: 'DRIVE YOUR PASSION',
    description: "Whether it's your first car or your dream car, we're here to help you drive it.",
  },
];

// Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function StatisticsSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="py-12 bg-white text-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* 1. Left Side: Image with Play Video Button */}
            <motion.div variants={itemVariants} className="lg:col-span-6 relative group">
              <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-80 rounded-3xl overflow-hidden shadow-sm">
                <Image
                  src="/images/about.webp" // Add showroom image path
                  alt="Galway Cars Showroom"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />

                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Center Big Play Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Play Video"
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 backdrop-blur-md shadow-xl text-slate-800 flex items-center justify-center transition-all border border-white"
                >
                  <Play className="w-6 h-6 fill-slate-800 ml-1" />
                </motion.button>

                {/* Bottom Left "Play Video" Pill Badge */}
                <button
                  onClick={() => setIsVideoOpen(true)}
                  className="absolute bottom-4 left-4 z-10 flex items-center space-x-2 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border border-white/20"
                >
                  <div className="w-5 h-5 rounded-full bg-white text-slate-900 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-slate-900 ml-0.5" />
                  </div>
                  <span>Play Video</span>
                </button>
              </div>
            </motion.div>

            {/* 2. Middle Content Column */}
            <motion.div variants={itemVariants} className="lg:col-span-6 flex flex-col justify-center py-2">
              {/* Gold Eyebrow */}
              <span className="text-2xl sm:text-4xl font-extrabold tracking-wider uppercase mb-2">
                ABOUT <span className="text-red-600"> US</span>
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                Galway's Trusted Used Car Specialists
              </h2>

              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                At Galway Cars, we're passionate about helping people find the right car at the right price. Every car we sell is carefully inspected for quality, safety, and performance.
              </p>

              {/* Checklist */}
              <ul className="mt-5 space-y-2.5">
                {[
                  "Quality checked vehicles",
                  "Transparent pricing",
                  "Expert advice & local support",
                  "After-sales support you can rely on",
                ].map((text, idx) => (
                  <li key={idx} className="flex items-center space-x-2.5 text-sm sm:text-base font-semibold text-slate-700">
                    <div className="w-5 h-5 rounded-full  text-red-600 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 stroke-3" />
                    </div>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-lg font-bold rounded-xl transition-colors shadow-sm"
                >
                  Learn More About Us
                </Link>
              </div>
            </motion.div>

          </motion.div>

          <div className="container mx-auto py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-gray-200"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex flex-col items-center text-center px-4 md:px-6"
                  >
                    <div className="mb-4 text-red-600">
                      <IconComponent className="w-12 h-12 stroke-[1.5]" />
                    </div>
                    <h3 className="text-base sm:text-xl font-bold tracking-wider text-gray-900 mb-2 uppercase">
                      {feature.title}
                    </h3>
                    <p className="text-base text-gray-600 max-w-xs leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video border border-white/10"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="About Us Showroom Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}