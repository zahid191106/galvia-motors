import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import HeroSlider from "@/components/hero/HeroSlider";
import CategorySection from "@/components/sections/CategorySection";
import AboutSection from "@/components/sections/AboutSection";
import FeaturedCarsSection from "@/components/vehicles/FeaturedCarsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import StatsSection from "@/components/sections/StatsSection";
import CtaTrustSection from "@/components/sections/CtaTrustSection";
import Footer from "@/components/layout/Footer";
import TestimonialsSection from "@/components/sections/TestimonialsSections";
import { getAllCarsOrEmpty, getCarFilterOptions } from "@/lib/sanity.cars";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutomotiveBusiness",
      "@id": "https://www.galviamotors.ie/#automotivebusiness",
      name: "Galvia Motors",
      url: "https://www.galviamotors.ie",
      logo: "https://www.galviamotors.ie/logo-car.png",
      image: "https://www.galviamotors.ie/logo-car.png",
      telephone: "+353833526830",
      email: "info@galviamotors.ie",
      priceRange: "€€",
      currenciesAccepted: "EUR",
      paymentAccepted: "Cash, Credit Card, Bank Transfer",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Galway" },
        { "@type": "AdministrativeArea", name: "Connacht" },
        { "@type": "AdministrativeArea", name: "Ireland" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Two Ditch, Castlegar",
        addressLocality: "Galway",
        addressRegion: "Co. Galway",
        postalCode: "H91 EE9F",
        addressCountry: "IE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "53.2919",
        longitude: "-9.0224",
      },
      hasMap: "https://maps.google.com/?q=Galvia+Motors+Castlegar+Galway",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      sameAs: [
        // "https://facebook.com/galviamotors",
        // "https://x.com/galviamotors",
        // "https://instagram.com/galviamotors",
        // "https://youtube.com/@galviamotors",
        // "https://tiktok.com/@galviamotors",
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://www.galviamotors.ie/#webpage",
      url: "https://www.galviamotors.ie/",
      name: "Galvia Motors Galway | Used Car Showroom",
      description:
        "Galvia Motors is a Galway used car showroom offering certified pre-owned vehicles, NCT-ready inspections, and flexible finance across Ireland.",
      publisher: {
        "@id": "https://www.galviamotors.ie/#automotivebusiness",
      },
      inLanguage: "en-IE",
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.galviamotors.ie/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What types of used cars are available at Galvia Motors Galway?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We stock inspected, NCT-ready used cars from premium hatchbacks and family SUVs to executive saloons, hybrids, and locally compliant imports.",
          },
        },
        {
          "@type": "Question",
          name: "Can I get finance and warranty for a car bought from your Galway showroom?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Galvia Motors offers flexible finance packages and warranty support for qualifying vehicles purchased from our Galway showroom.",
          },
        },
        {
          "@type": "Question",
          name: "How does Galvia Motors verify car history and NCT readiness?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every car is inspected against a 35-point Galway readiness checklist, including NCT preparation, service history validation, and a full Irish compliance review.",
          },
        },
        {
          "@type": "Question",
          name: "Do you sell high-quality Japanese import cars in Ireland?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we specialize in premium Japanese imports. All our imported vehicles undergo full conversions to match Irish road regulations, receive comprehensive history checks, and come pre-cleared through customs.",
          },
        },
        {
          "@type": "Question",
          name: "Is Vehicle Registration Tax (VRT) included in your car prices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, all vehicles listed for sale at Galvia Motors have their Vehicle Registration Tax (VRT) fully paid and settled. The price you see includes all Irish registration fees.",
          },
        },
        {
          "@type": "Question",
          name: "Can I trade in my old car at Galvia Motors Galway?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. We accept trade-ins and part-exchanges for all makes and models. Bring your car to our Castlegar showroom for a transparent valuation against any vehicle in our stock.",
          },
        },
        {
          "@type": "Question",
          name: "Do you deliver vehicles to buyers outside of Galway?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, while our main showroom is in Galway, we offer secure nationwide vehicle delivery options across the Republic of Ireland for absolute buying convenience.",
          },
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: "Galvia Motors | Galway's Trusted Used Car Dealer",
  description:
    "Shop verified used cars from our Galway showroom and across Ireland with Galvia Motors. Transparent pricing, finance support, and NCT-ready vehicles.",
  keywords: [
    "used cars Galway",
    "Galway car dealership",
    "NCT ready cars",
    "Irish car finance",
    "premium used cars",
  ],
  alternates: {
    canonical: "https://www.galviamotors.ie",
  },
  openGraph: {
    title: "Galvia Motors | Galway's Trusted Used Car Dealer",
    description:
      "Shop verified used cars from our Galway showroom and across Ireland with Galvia Motors. Transparent pricing, finance support, and NCT-ready vehicles.",
    type: "website",
    locale: "en_IE",
    images: ["/logo-car.png"],
  },
};

export default async function Page() {
  const cars = await getAllCarsOrEmpty();
  const filterOptions = getCarFilterOptions(cars);

  return (
    <>
      <div className="min-h-screen">
        <Header />

        <main>
          {/* Your Hero Section & Search Bar go here */}
          <HeroSlider filterOptions={filterOptions} />
          <CategorySection />
          <FeaturedCarsSection cars={cars} />
          <StatsSection />
          <AboutSection />
          <CtaTrustSection />
          <WhyChooseUsSection />
          <TestimonialsSection />
          <BlogSection />
          <FaqSection />
          <ContactSection />
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(homeStructuredData),
          }}
        />
      </div>
      <Footer />

      {/* old desing */}
      {/* <HomePage /> */}
    </>
  );
}
