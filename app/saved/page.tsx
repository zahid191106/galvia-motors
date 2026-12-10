import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SavedCarsList from "./SavedCarsList";
import { getAllCarsOrEmpty } from "@/lib/sanity.cars";

export const metadata: Metadata = {
  title: "Saved Cars",
  description:
    "View the cars you have saved to your shortlist at Galvia Motors.",
  alternates: {
    canonical: "https://www.galviamotors.ie/saved",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SavedCarsPage() {
  const cars = await getAllCarsOrEmpty();

  return (
    <>
      <Header solid sticky />
      <main className="flex-1">
        <SavedCarsList cars={cars} />
      </main>
      <Footer />
    </>
  );
}
