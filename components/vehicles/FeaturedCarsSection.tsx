"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowRight, ChevronRight, ChevronLeft } from "lucide-react";

import CarCard, { Car } from "./CarCard";
import type { SanityCar } from "@/lib/sanity.cars";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function FeaturedCarsSection({ cars }: { cars: SanityCar[] }) {
  const featuredCars: Car[] = cars.slice(0, 8).map((car) => ({
    id: car._id,
    title: car.title,
    make: car.make || "Unknown",
    price: car.price ?? 0,
    images: car.images,
    mileage: car.mileage ? `${car.mileage.toLocaleString("en-IE")} km` : "N/A",
    fuelType: car.fuelType ?? "Unknown",
    transmission: car.gearbox ?? "Unknown",
    availability: car.availability ?? "available",
    slug: car.slug?.current ?? "",
  }));
  const swiperRef = useRef<SwiperType | null>(null);

  // Dynamic Navigation State
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="py-12 bg-slate-50 text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Row */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Featured
            <span className="text-red-600"> Cars</span>
          </h2>

          <Link
            href="/cars"
            className="group flex items-center space-x-1.5 text-base font-semibold text-red-600 hover:text-red-600 transition-colors"
          >
            <span>View all cars</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative group/carousel">
          {featuredCars.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white py-20 text-center text-slate-500">
              No cars are available right now.
            </div>
          ) : (
            <>
              {/* Previous Floating Arrow Button */}
              {!isBeginning && (
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous Featured Cars"
                  className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-xl border border-slate-100 text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}

              <Swiper
                modules={[Navigation]}
                spaceBetween={16}
                slidesPerView={1.15}
                onBeforeInit={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSwiper={(swiper) => {
                  // Initialize dynamic states once Swiper is ready
                  setIsBeginning(swiper.isBeginning);
                  setIsEnd(swiper.isEnd);
                }}
                onSlideChange={handleSlideChange}
                breakpoints={{
                  640: { slidesPerView: 2.2, spaceBetween: 16 },
                  1024: { slidesPerView: 3.5, spaceBetween: 20 },
                  1280: { slidesPerView: 4, spaceBetween: 16 },
                }}
                className="w-full py-2!"
              >
                {featuredCars.map((car) => (
                  <SwiperSlide key={car.id} className="h-auto">
                    <CarCard car={car} />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Next Floating Arrow Button */}
              {!isEnd && (
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next Featured Cars"
                  className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-xl border border-slate-100 text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}
            </>
          )}
        </div>

      </div>
    </section>
  );
}