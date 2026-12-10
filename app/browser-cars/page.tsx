import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getAllCarsOrEmpty } from "@/lib/sanity.cars";
import BrowserCars, { type BrowserCar } from "./BrowserCars";

export const metadata: Metadata = {
  title: "Browse Used Cars",
  description:
    "Browse quality checked used cars at Galvia Motors in Galway. Filter by make, body type, fuel, transmission, year, and budget.",
  alternates: {
    canonical: "https://www.galviamotors.ie/browser-cars",
  },
};

async function BrowserCarsContent() {
  const cars: BrowserCar[] = await getAllCarsOrEmpty();

  return <BrowserCars cars={cars} />;
}

export default function BrowserCarsPage() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <BrowserCarsContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
