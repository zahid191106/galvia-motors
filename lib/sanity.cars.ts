import { cacheLife } from "next/cache";
import { client } from "./sanity.client";
import { ALL_CARS_QUERY } from "./sanity.queries";

export interface SanityCarImage {
  asset?: {
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width?: number;
        height?: number;
        aspectRatio?: number;
      };
    };
  };
}

export interface SanityCar {
  _id: string;
  _createdAt?: string;
  title: string;
  slug?: { current?: string };
  availability?: string;
  make?: string;
  model?: string;
  year?: number;
  price?: number;
  engine?: string;
  mileage?: number;
  gearbox?: string;
  fuelType?: string;
  bodyType?: string;
  doors?: number;
  color?: string;
  description?: string;
  features?: string[];
  images?: SanityCarImage[];
  isFeatured?: boolean;
}

export interface CarFilterOptions {
  makes: string[];
  models: string[];
  fuelTypes: string[];
}

export function getCarFilterOptions(cars: SanityCar[]): CarFilterOptions {
  const uniqueSorted = (values: (string | undefined)[]) =>
    [
      ...new Set(
        values
          .filter((value): value is string => Boolean(value?.trim()))
          .map((value) => value.trim()),
      ),
    ].sort((first, second) =>
      first.localeCompare(second, "en-IE", { sensitivity: "base" }),
    );

  return {
    makes: uniqueSorted(cars.map((car) => car.make)),
    models: uniqueSorted(cars.map((car) => car.model)),
    fuelTypes: uniqueSorted(cars.map((car) => car.fuelType)),
  };
}

export async function getAllCars(): Promise<SanityCar[]> {
  "use cache";
  cacheLife("hours");

  return client.fetch<SanityCar[]>(ALL_CARS_QUERY);
}

export async function getAllCarsOrEmpty(): Promise<SanityCar[]> {
  try {
    return await getAllCars();
  } catch {
    console.warn("Sanity is unreachable; rendering without vehicle inventory.");
    return [];
  }
}
