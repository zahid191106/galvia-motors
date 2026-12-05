"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";

import FloatingSearch from "./FloatingSearch";
import type { CarFilterOptions } from "@/lib/sanity.cars";

const HeroCarousel = dynamic(() => import("./HeroCarousel"), { ssr: false });

export default function HeroSlider({
  filterOptions,
}: {
  filterOptions: CarFilterOptions;
}) {
  return (
    <section className="relative w-full bg-[#05131D] pb-20 lg:pb-28">
      <HeroCarousel />

      {/* Floating Search Container Overlapping Hero */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-30 -mt-16 lg:-mt-20">
        <Suspense
          fallback={<div className="h-64 rounded-2xl bg-white shadow-2xl sm:rounded-3xl" />}
        >
          <FloatingSearch filterOptions={filterOptions} />
        </Suspense>
      </div>
    </section>
  );
}