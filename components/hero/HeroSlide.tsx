"use client";

import React from "react";
import Image from "next/image";

interface HeroSlideProps {
  imageUrl: string;
  altText: string;
}

export default function HeroSlide({ imageUrl, altText }: HeroSlideProps) {
  return (
    <div className="relative w-full h-full min-h-150 sm:min-h-160 lg:min-h-195 overflow-hidden">
      {/* Background Image */}
      <Image
        src={imageUrl}
        alt={altText}
        fill
        priority
        className="object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        sizes="100vw"
      />

      {/* Dark Overlay Gradients */}
      <div className="absolute inset-0 bg-linear-to-r from-[#030d15]/85 via-[#030d15]/50 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-[#05131D] via-transparent to-black/40" />
    </div>
  );
}