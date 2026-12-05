"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { Award, Users, Car, Star } from "lucide-react";

// Animated Counter Component
function AnimatedCounter({ value, duration = 2 }: { value: string; duration?: number }) {
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);
  const ref = useRef(null);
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

// Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function StatsSection() {
  return (
    <section className="py-6 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm"
        >
          {/* Grid layout: 1 col on mobile, 2 cols on tablet, 4 horizontal columns on large screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-slate-200/80">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.id}
                  variants={itemVariants}
                  className="flex items-center space-x-4 lg:justify-center lg:px-6 group"
                >
                  {/* Icon Circle */}
                  <div className="w-16 h-16 rounded-full bg-red-100 border border-red-200 flex items-center justify-center shrink-0 text-amber-500 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 stroke-2 text-red-600" />
                  </div>

                  {/* Stat Text */}
                  <div>
                    <div className="text-xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight flex items-center gap-1">
                      <AnimatedCounter value={stat.value} />
                    </div>

                    <p className="text-sm sm:text-lg font-semibold text-slate-500 leading-tight">
                      {stat.label}
                    </p>

                    {/* Star Rating sublabel if applicable */}
                    {stat.isRating && (
                      <div className="mt-1 flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-sm text-slate-600 font-medium ml-1">
                          {stat.sublabel}
                        </span>
                      </div>
                    )}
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