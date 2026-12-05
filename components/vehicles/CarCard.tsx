"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

export interface Car {
  id: string;
  title: string;
  make: string;
  price: number;
  images?: { asset?: { url?: string } }[];
  mileage: string;
  fuelType: string;
  transmission: string;
  availability: string;
  slug: string;
}

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const imageUrl = car.images?.[0]?.asset?.url ?? "/images/cars/default-car.jpg";

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);

    if (!isSaved) {
      toast.success(`${car.title} saved to your favorites!`);
    } else {
      toast.info(`Removed ${car.title} from favorites.`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group bg-white rounded-2xl border border-slate-100/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-16/16 bg-slate-100 overflow-hidden">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={car.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}

        {/* Top Overlay Badge */}
        {car.availability === 'sold' && (
          <div className="absolute top-4 right-4 z-20 pointer-events-none">
            <svg width="120" height="120" viewBox="0 0 400 400" className="drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="redGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff5a5a"/>
                  <stop offset="100%" stopColor="#b30000"/>
                </radialGradient>
              </defs>
              <g transform="rotate(-15 200 200)">
                <polygon 
                  points="200,25 225,70 275,45 285,95 335,85 320,135 370,155 335,195 375,230 325,245 340,295 290,290 280,340 230,315 200,370 170,315 120,340 110,290 60,295 75,245 25,230 65,195 30,155 80,135 65,85 115,95 125,45 175,70" 
                  fill="url(#redGrad)" 
                  stroke="#fff" 
                  strokeWidth="10"
                />
                <text x="200" y="225" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="70" fontWeight="900" fill="white">
                  SOLD
                </text>
              </g>
            </svg>
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={toggleWishlist}
          aria-label="Save to Wishlist"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all active:scale-90"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? "fill-red-500 text-red-500" : "text-white"
            }`}
          />
        </button>
      </div>

      {/* Card Details Body */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          {/* Title */}
          <Link href={`/cars/${car.slug}`}>
            <h3 className="text-base sm:text-xl font-bold text-[#0F172A] group-hover:text-red-600 transition-colors line-clamp-1">
              {car.title}
            </h3>
          </Link>

          {/* Subtitle / Variant */}
            <p className="text-base font-medium text-slate-600 mt-0.5 line-clamp-1">
              {car.make}
            </p>

          {/* Metadata Specs Row */}
          <p className="text-base font-medium text-slate-500 mt-2">
            {car.mileage} <span className="text-slate-300 mx-1">•</span> {car.fuelType}{" "}
            <span className="text-slate-300 mx-1">•</span> {car.transmission}
          </p>
        </div>

        {/* Price & Action Button Footer Row */}
        <div className="flex items-center justify-between pt-4 mt-3 border-t border-slate-100">
          <span className="text-lg sm:text-xl font-extrabold text-red-600">
            €{car.price.toLocaleString("en-IE")}
          </span>

          <Link
            href={`/cars/${car.slug}`}
            className="w-9 h-9 rounded-full border border-red-200 bg-red-200 hover:bg-red-600 hover:border-red-600 text-red-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}