"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Handshake,
  FileText,
  Clock,
  Award,
  MapPin,
  Play,
  X,
} from "lucide-react";

// Feature list data matching your screenshot
const features = [
  {
    id: "quality",
    title: "Quality Assured",
    description: "Every car is inspected for peace of mind",
    icon: ShieldCheck,
  },
  {
    id: "transparent",
    title: "Fair & Transparent",
    description: "No hidden fees. Honest pricing always",
    icon: Handshake,
  },
  {
    id: "finance",
    title: "Finance Options",
    description: "Flexible plans to fit your budget",
    icon: FileText,
  },
  {
    id: "support",
    title: "After-Sales Support",
    description: "We're here even after you drive away",
    icon: Clock,
  },
  {
    id: "warranty",
    title: "Warranty Available",
    description: "Up to 12 months on selected cars",
    icon: Award,
  },
  {
    id: "experts",
    title: "Local Experts",
    description: "Proudly serving all of Ireland",
    icon: MapPin,
  },
];

// Motion Variants
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function WhyChooseUsSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="py-12 bg-white text-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Container Card */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="bg-[#F3F8FC] rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-100 shadow-sm flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12"
          >
            
            {/* Left Side: Text Content & Features Grid */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-8">
                  Why <span className="text-red-600">Choose</span> Us?
                </h2>

                {/* 2-row x 3-column Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {features.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.div
                        key={item.id}
                        variants={itemVariants}
                        className="flex items-start space-x-3.5 group"
                      >
                        {/* Circular Teal Icon Badge */}
                        <div className="w-14 h-14 rounded-full bg-white border border-red-100 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                          <IconComponent className="w-8 h-8 stroke-[2.2]" />
                        </div>

                        {/* Text */}
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-red-600 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side: Showroom Image with Floating Tour Button */}
            <div className="w-full lg:w-115 xl:w-125 shrink-0">
              <div className="relative w-full h-64 sm:h-80 lg:h-full min-h-65 rounded-2xl overflow-hidden shadow-md group">
                {/* Background Showroom Image */}
                <Image
                  src="/images/about.webp" // Place your showroom image in /public/images/
                  alt="Showroom"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />

                {/* Subtle Image Overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Floating "Take a Quick Tour" Overlay Badge */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsVideoOpen(true)}
                  className="absolute bottom-4 left-4 z-10 flex items-center space-x-3 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/10 text-white rounded-2xl px-4 py-3 shadow-lg transition-all"
                >
                  <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-base font-bold leading-tight">
                      Take a Quick Tour
                    </span>
                    <span className="block text-sm text-slate-300 leading-tight">
                      of our showroom
                    </span>
                  </div>
                </motion.button>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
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
                title="Showroom Tour"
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