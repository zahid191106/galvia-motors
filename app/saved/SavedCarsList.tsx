"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import CarCard, { type Car } from "@/components/vehicles/CarCard";
import { useWishlist } from "@/lib/wishlist";
import type { SanityCar } from "@/lib/sanity.cars";

export default function SavedCarsList({ cars }: { cars: SanityCar[] }) {
  const { savedIds } = useWishlist();
  const hasHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const savedCars = useMemo(() => {
    const carsById = new Map(cars.map((car) => [car._id, car]));

    return savedIds.flatMap((id): Car[] => {
      const car = carsById.get(id);
      if (!car) return [];

      return [
        {
          id: car._id,
          title: car.title,
          make: car.make || "Unknown",
          price: car.price ?? 0,
          images: car.images,
          mileage:
            typeof car.mileage === "number"
              ? `${car.mileage.toLocaleString("en-IE")} km`
              : "N/A",
          fuelType: car.fuelType ?? "Unknown",
          transmission: car.gearbox ?? "Unknown",
          availability: car.availability ?? "available",
          slug: car.slug?.current ?? "",
        },
      ];
    });
  }, [cars, savedIds]);

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-maroon">
              Your shortlist
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Saved cars
            </h1>
          </div>
          {hasHydrated && savedCars.length > 0 && (
            <p className="text-base text-slate-500" aria-live="polite">
              {savedCars.length} {savedCars.length === 1 ? "car" : "cars"} saved
            </p>
          )}
        </div>

        {!hasHydrated ? (
          <div
            className="min-h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            aria-label="Loading saved cars"
          />
        ) : savedCars.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {savedCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-maroon">
              <Heart aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No saved cars yet
            </h2>
            <p className="mt-2 max-w-md text-base leading-6 text-slate-500">
              Tap the heart on any car to save it here. Your shortlist stays on
              this device.
            </p>
            <Link
              href="/browser-cars"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-base font-bold text-white transition hover:bg-maroon"
            >
              Browse cars
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
