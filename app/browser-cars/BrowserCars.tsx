"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  CarFront,
  CheckCircle2,
  Fuel,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import WishlistButton from "@/components/WishlistButton";

export interface BrowserCar {
  _id: string;
  title: string;
  slug?: { current?: string } | string;
  availability?: string;
  make?: string;
  model?: string;
  year?: number;
  price?: number;
  mileage?: number;
  gearbox?: string;
  fuelType?: string;
  bodyType?: string;
  images?: { asset?: { url?: string } }[] | null;
}

type Filters = {
  make: string;
  bodyType: string;
  fuelType: string;
  gearbox: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
};

const emptyFilters: Filters = {
  make: "",
  bodyType: "",
  fuelType: "",
  gearbox: "",
  minPrice: "",
  maxPrice: "",
  minYear: "",
  maxYear: "",
};

const selectClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-800 outline-none transition focus:border-maroon focus:ring-4 focus:ring-red-100";
const inputClass =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-maroon focus:ring-4 focus:ring-red-100";

function getSlug(car: BrowserCar) {
  return typeof car.slug === "string" ? car.slug : car.slug?.current;
}

function uniqueOptions(values: (string | undefined)[]) {
  const options = new Map<string, string>();

  values.forEach((value) => {
    const trimmed = value?.trim();
    if (trimmed && !options.has(trimmed.toLowerCase())) {
      options.set(trimmed.toLowerCase(), trimmed);
    }
  });

  return [...options.values()].sort((first, second) =>
    first.localeCompare(second, "en-IE", { sensitivity: "base" }),
  );
}

function matchesFilter(value: string | undefined, selected: string) {
  return !selected || value?.trim().toLowerCase() === selected.toLowerCase();
}

function FilterFields({
  cars,
  filters,
  onChange,
}: {
  cars: BrowserCar[];
  filters: Filters;
  onChange: (field: keyof Filters, value: string) => void;
}) {
  const makes = uniqueOptions(cars.map((car) => car.make));
  const bodyTypes = uniqueOptions(cars.map((car) => car.bodyType));
  const fuelTypes = uniqueOptions(cars.map((car) => car.fuelType));
  const gearboxes = uniqueOptions(cars.map((car) => car.gearbox));

  return (
    <div className="space-y-5">
      <label className="block text-base font-semibold text-slate-700">
        Make
        <select
          className={selectClass}
          value={filters.make}
          onChange={(event) => onChange("make", event.target.value)}
        >
          <option value="">All makes</option>
          {makes.map((make) => (
            <option key={make} value={make}>
              {make}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-base font-semibold text-slate-700">
        Body type
        <select
          className={selectClass}
          value={filters.bodyType}
          onChange={(event) => onChange("bodyType", event.target.value)}
        >
          <option value="">Any body type</option>
          {bodyTypes.map((bodyType) => (
            <option key={bodyType} value={bodyType}>
              {bodyType}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-base font-semibold text-slate-700">
        Fuel
        <select
          className={selectClass}
          value={filters.fuelType}
          onChange={(event) => onChange("fuelType", event.target.value)}
        >
          <option value="">Any fuel</option>
          {fuelTypes.map((fuelType) => (
            <option key={fuelType} value={fuelType}>
              {fuelType}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-base font-semibold text-slate-700">
        Transmission
        <select
          className={selectClass}
          value={filters.gearbox}
          onChange={(event) => onChange("gearbox", event.target.value)}
        >
          <option value="">Any transmission</option>
          {gearboxes.map((gearbox) => (
            <option key={gearbox} value={gearbox}>
              {gearbox}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="text-base font-semibold text-slate-700">Price (€)</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="sr-only" htmlFor="min-price">
            Minimum price
          </label>
          <input
            id="min-price"
            className={inputClass}
            type="number"
            min="0"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(event) => onChange("minPrice", event.target.value)}
          />
          <label className="sr-only" htmlFor="max-price">
            Maximum price
          </label>
          <input
            id="max-price"
            className={inputClass}
            type="number"
            min="0"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(event) => onChange("maxPrice", event.target.value)}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-base font-semibold text-slate-700">Year</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="sr-only" htmlFor="min-year">
            Earliest year
          </label>
          <input
            id="min-year"
            className={inputClass}
            type="number"
            min="1900"
            placeholder="From"
            value={filters.minYear}
            onChange={(event) => onChange("minYear", event.target.value)}
          />
          <label className="sr-only" htmlFor="max-year">
            Latest year
          </label>
          <input
            id="max-year"
            className={inputClass}
            type="number"
            min="1900"
            placeholder="To"
            value={filters.maxYear}
            onChange={(event) => onChange("maxYear", event.target.value)}
          />
        </div>
      </fieldset>
    </div>
  );
}

function CarListingCard({ car }: { car: BrowserCar }) {
  const slug = getSlug(car);
  const imageUrl = car.images?.[0]?.asset?.url;
  const specs = [
    car.year,
    car.mileage ? `${car.mileage.toLocaleString("en-IE")} km` : undefined,
    car.fuelType,
    car.gearbox,
  ].filter(Boolean);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={slug ? `/cars/${slug}` : "/browser-cars"}
        className="block"
        aria-label={`View ${car.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={car.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-300">
              <CarFront aria-hidden="true" className="h-16 w-16" />
            </div>
          )}
          {car.availability === "sold" ? (
            <span className="absolute left-4 top-4 rounded-full bg-slate-900/90 px-3 py-1 text-sm font-bold uppercase tracking-wider text-white">
              Sold
            </span>
          ) : (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-emerald-700 shadow-sm">
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
              Available
            </span>
          )}
        </div>

        <div className="p-5">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-maroon">
            {[car.make, car.model].filter(Boolean).join(" ")}
          </p>
          <h3 className="mt-2 min-h-12 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-maroon">
            {car.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-slate-500">
            {specs.map((spec) => (
              <span key={spec} className="whitespace-nowrap">
                {spec}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xl font-extrabold text-slate-950">
              {typeof car.price === "number"
                ? `€${car.price.toLocaleString("en-IE")}`
                : "Price on request"}
            </span>
            <span className="inline-flex items-center gap-1 text-base font-bold text-maroon">
              View car
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </Link>
      <WishlistButton carId={car._id} variant="overlay" />
    </article>
  );
}

export default function BrowserCars({ cars }: { cars: BrowserCar[] }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredCars = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = cars.filter((car) => {
      const matchesQuery =
        !normalizedQuery ||
        [car.title, car.make, car.model]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(normalizedQuery));

      return (
        matchesQuery &&
        matchesFilter(car.make, filters.make) &&
        matchesFilter(car.bodyType, filters.bodyType) &&
        matchesFilter(car.fuelType, filters.fuelType) &&
        matchesFilter(car.gearbox, filters.gearbox) &&
        (!filters.minPrice ||
          (typeof car.price === "number" &&
            car.price >= Number(filters.minPrice))) &&
        (!filters.maxPrice ||
          (typeof car.price === "number" &&
            car.price <= Number(filters.maxPrice))) &&
        (!filters.minYear ||
          (typeof car.year === "number" &&
            car.year >= Number(filters.minYear))) &&
        (!filters.maxYear ||
          (typeof car.year === "number" &&
            car.year <= Number(filters.maxYear)))
      );
    });

    return filtered.sort((first, second) => {
      if (sortBy === "price-low") return (first.price ?? 0) - (second.price ?? 0);
      if (sortBy === "price-high") return (second.price ?? 0) - (first.price ?? 0);
      if (sortBy === "year-old") return (first.year ?? 0) - (second.year ?? 0);
      return (second.year ?? 0) - (first.year ?? 0);
    });
  }, [cars, filters, query, sortBy]);

  const activeFilters = Object.values(filters).filter(Boolean).length;
  const clearFilters = () => {
    setFilters(emptyFilters);
    setQuery("");
  };
  const updateFilter = (field: keyof Filters, value: string) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#071722] text-white">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/hero-car-1.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06131d] via-[#06131d]/90 to-[#06131d]/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071722] via-transparent to-black/20" />

        <div className="mx-auto container px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-44">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-slate-200 backdrop-blur">
              Galvia Motors · Galway, Ireland
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
              Find a car that feels{" "}
              <span className="text-maroon">right.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore quality checked cars, compare the details, and find your
              next drive with confidence.
            </p>
          </div>

          <form
            className="mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border border-white/15 bg-white p-3 shadow-2xl shadow-black/20 sm:flex-row sm:items-center"
            onSubmit={(event) => {
              event.preventDefault();
              document
                .getElementById("inventory")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 px-2">
              <Search
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-slate-400"
              />
              <span className="sr-only">Search by make or model</span>
              <input
                className="w-full border-0 bg-transparent py-2 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0 sm:text-base"
                placeholder="Try Toyota, SUV, hybrid..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              )}
            </label>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-maroon px-6 text-base font-bold text-white transition hover:bg-maroon focus:outline-none focus:ring-4 focus:ring-red-300"
            >
              Search cars
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-lg text-slate-300">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-400" />
              Carefully checked
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-400" />
              Transparent pricing
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-400" />
              Friendly local team
            </span>
          </div>
        </div>
      </section>

      <section
        id="inventory"
        className="scroll-mt-24 bg-slate-50 py-12 sm:py-16"
      >
        <div className="mx-auto container px-5 sm:px-8 lg:px-10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-maroon">
                The collection
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Browse our cars
              </h2>
            </div>
            <p className="text-base text-slate-500">
              Find the right match from our latest stock.
            </p>
          </div>

          <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="car-filters"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-base font-semibold text-slate-800 shadow-sm"
            >
              <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
              Filters
              {activeFilters > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-maroon px-1 text-sm text-white">
                  {activeFilters}
                </span>
              )}
            </button>
            {activeFilters > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-base font-semibold text-maroon"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
            <aside
              id="car-filters"
              className={`${filtersOpen ? "block" : "hidden"} h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:block`}
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <SlidersHorizontal
                    aria-hidden="true"
                    className="h-4 w-4 text-maroon"
                  />
                  Refine results
                </h3>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-slate-500 transition hover:text-maroon"
                >
                  Reset
                </button>
              </div>
              <FilterFields
                cars={cars}
                filters={filters}
                onChange={updateFilter}
              />
            </aside>

            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-base text-slate-600" aria-live="polite">
                  <span className="font-bold text-slate-950">
                    {filteredCars.length}
                  </span>{" "}
                  {filteredCars.length === 1 ? "car" : "cars"} found
                </p>
                <label className="flex items-center gap-2 text-base font-medium text-slate-600">
                  <ArrowDownUp
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-400"
                  />
                  <span className="sr-only">Sort cars</span>
                  <select
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 outline-none focus:border-maroon"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                  >
                    <option value="newest">Newest year</option>
                    <option value="year-old">Oldest year</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                  </select>
                </label>
              </div>

              {filteredCars.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCars.map((car) => (
                    <CarListingCard key={car._id} car={car} />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-maroon">
                    <Fuel aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    No matching cars
                  </h3>
                  <p className="mt-2 max-w-sm text-base leading-6 text-slate-500">
                    Try changing your search or clearing some filters to see
                    more of our collection.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-base font-bold text-white transition hover:bg-maroon"
                  >
                    Clear search and filters
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
