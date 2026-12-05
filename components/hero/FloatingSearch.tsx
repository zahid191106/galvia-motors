"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import type { CarFilterOptions } from "@/lib/sanity.cars";

const searchSchema = z.object({
  make: z.string().optional(),
  model: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  minYear: z.string().optional(),
  fuelType: z.string().optional(),
});

type SearchFormValues = z.infer<typeof searchSchema>;

const categoryPills = [
  { id: "all", label: "All Cars" },
  { id: "SUV", label: "SUV" },
  { id: "Hatchback", label: "Hatchback" },
  { id: "Sedan", label: "Sedan" },
  { id: "Hybrid", label: "Hybrid" },
];

export default function FloatingSearch({
  filterOptions,
}: {
  filterOptions: CarFilterOptions;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("all");

  const { register, handleSubmit, reset } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      make: searchParams.get("make") || "",
      model: searchParams.get("model") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      minYear: searchParams.get("minYear") || "",
      fuelType: searchParams.get("fuelType") || "",
    },
  });

  useEffect(() => {
    reset({
      make: searchParams.get("make") || "",
      model: searchParams.get("model") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      minYear: searchParams.get("minYear") || "",
      fuelType: searchParams.get("fuelType") || "",
    });
  }, [searchParams, reset]);

  const onSubmit = (data: SearchFormValues) => {
    const queryParams = new URLSearchParams();
    if (data.make) queryParams.set("make", data.make.trim());
    if (data.model) queryParams.set("model", data.model.trim());
    if (data.minPrice) queryParams.set("minPrice", data.minPrice);
    if (data.maxPrice) queryParams.set("maxPrice", data.maxPrice);
    if (data.minYear) queryParams.set("minYear", data.minYear);
    if (data.fuelType) queryParams.set("fuelType", data.fuelType);
    if (activeCategory !== "all") queryParams.set("bodyType", activeCategory);

    router.push(`/cars?${queryParams.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-7 text-slate-800 border border-slate-100">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        
        {/* Main Grid Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
          
          {/* Make Select */}
          <div className="lg:col-span-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
              Make
            </label>
            <div className="relative flex items-center">
              <select
                {...register("make")}
                className="w-full bg-transparent text-base sm:text-base font-semibold text-slate-800 focus:outline-none appearance-none cursor-pointer pr-4"
              >
                <option value="">Any Make</option>
                {filterOptions.makes.map((make) => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
              <ChevronDown className="w-5 h-5 text-slate-400 absolute right-0 pointer-events-none" />
            </div>
          </div>

          {/* Model Select */}
          <div className="lg:col-span-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
              Model
            </label>
            <div className="relative flex items-center">
              <select
                {...register("model")}
                className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 focus:outline-none appearance-none cursor-pointer pr-4"
              >
                <option value="">Any Model</option>
                {filterOptions.models.map((model) => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
              <ChevronDown className="w-5 h-5 text-slate-400 absolute right-0 pointer-events-none" />
            </div>
          </div>

          {/* Price Range */}
          <div className="lg:col-span-3 flex flex-col gap-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
             Price
            </label>
            <div className="flex items-center space-x-2 text-base font-semibold text-slate-800">
              <div className="flex items-center space-x-2 text-base font-semibold text-slate-800">
                <span className="text-slate-600 font-semibold">€</span>
                <input
                  type="number"
                  placeholder="Min"
                  {...register("minPrice")}
                  className="w-full bg-transparent focus:outline-none"
                />
              </div>

              {/* <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
                Max Price (€)
              </label> */}
              <div className="flex items-center space-x-2 text-base font-semibold text-slate-800">
                <span className="text-slate-600 font-semibold">€</span>
                <input
                  type="number"
                  placeholder="Max"
                  {...register("maxPrice")}
                  className="w-full bg-transparent focus:outline-none"
                />
              </div>
            </div>
            
          </div>

          {/* <div className="lg:col-span-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
              Max Price (€)
            </label>
            <div className="flex items-center space-x-2 text-base font-semibold text-slate-800">
              <span className="text-slate-600 font-semibold">€</span>
              <input
                type="number"
                placeholder="Max"
                {...register("maxPrice")}
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
          </div> */}

          {/* Year From */}
          <div className="lg:col-span-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
              Year From
            </label>
            <div className="relative flex items-center">
              <input
                type="number"
                {...register("minYear")}
                placeholder="Any Year"
                className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 focus:outline-none appearance-none pr-4"
              />
            </div>
          </div>

          {/* Fuel Type */}
          <div className="lg:col-span-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3 hover:bg-slate-100/80 transition-colors">
            <label className="block text-base font-bold text-slate-500 uppercase tracking-wider mb-1">
              Fuel Type
            </label>
            <div className="relative flex items-center">
              <select
                {...register("fuelType")}
                className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 focus:outline-none appearance-none cursor-pointer pr-4"
              >
                <option value="">Any Fuel</option>
                {filterOptions.fuelTypes.map((fuelType) => (
                  <option key={fuelType} value={fuelType}>{fuelType}</option>
                ))}
              </select>
              <ChevronDown className="w-5 h-5 text-slate-400 absolute right-0 pointer-events-none" />
            </div>
          </div>

          {/* Submit Search Button (Teal Circle) */}
          <div className="lg:col-span-1 flex justify-end">
            <button
              type="submit"
              className="w-full lg:w-14 h-12 lg:h-14 rounded-xl lg:rounded-2xl bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-all shadow-lg shadow-red-500/25 active:scale-95"
              aria-label="Search Vehicles"
            >
              <Search className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

        </div>

        {/* Bottom Bar: Advanced Search & Quick Body Category Pills */}
        <div className="pt-2 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Advanced Search Link */}
          <button
            type="button"
            onClick={() => router.push("/cars")}
            className="flex items-center space-x-2 text-sm sm:text-base font-semibold text-slate-700 hover:text-red-600 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <span>Advanced Search</span>
          </button>

          {/* Category Quick Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryPills.map((pill) => {
              const isActive = activeCategory === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveCategory(pill.id)}
                  className={`px-3.5 py-1.5 rounded-full text-sm sm:text-base font-semibold transition-all ${
                    isActive
                      ? "bg-red-200 text-red-600"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

        </div>

      </form>
    </div>
  );
}