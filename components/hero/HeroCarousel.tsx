"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";

import HeroContent from "./HeroContent";
import HeroSlide from "./HeroSlide";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    image: "/images/hero-car-1.png",
    title1: "Drive Your.",
    title2: "Dream Car.",
    subtitle: "Carefully inspected used cars at fair prices across Galway & Ireland.",
  },
  {
    id: 2,
    image: "/images/hero-car-2.png",
    title1: "Expectional Cars",
    title2: "Expectional Service.",
    subtitle: "Explore our handpick collection of premium used cars. Drive away with confidence",
  },
  {
    id: 3,
    image: "/images/hero-car-3.png",
    title1: "Your Journey",
    title2: "Starts Here.",
    subtitle: "Flexible finance options available. No hidden fees, No hassle",
  },
];

export default function HeroCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        slidesPerView={1}
        slidesPerGroup={1}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        pagination={{
          el: ".custom-swiper-pagination",
          clickable: true,
        }}
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full">
              <HeroSlide imageUrl={slide.image} altText={slide.title1} />
              <div className="absolute inset-0 z-10 flex items-center">
                <div className="container mx-auto w-full px-4 sm:px-6 lg:px-8">
                  <HeroContent
                    titleLine1={slide.title1}
                    titleLine2={slide.title2}
                    subtitle={slide.subtitle}
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/70 sm:left-8 lg:flex"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/70 sm:right-8 lg:flex"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="custom-swiper-pagination absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 items-center space-x-2 [&_.swiper-pagination-bullet]:h-3 [&_.swiper-pagination-bullet]:w-3 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/40 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:w-8! [&_.swiper-pagination-bullet-active]:bg-teal-400!" />
    </div>
  );
}
