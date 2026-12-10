import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CarFront,
  CheckCircle2,
  DoorOpen,
  Fuel,
  Gauge,
  Mail,
  MapPin,
  Palette,
  Phone,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CarImageSlider from "@/components/CarImageSlider";
import ShareButton from "@/components/ShareButton";
import WishlistButton from "@/components/WishlistButton";
import { getAllCarsOrEmpty, type SanityCar } from "@/lib/sanity.cars";

type RelatedCar = SanityCar;

const formatPrice = (price?: number) =>
  typeof price === "number"
    ? `€${price.toLocaleString("en-IE")}`
    : "Price on request";

async function getCar(slug: string) {
  const cars = await getAllCarsOrEmpty();
  return cars.find((car) => car.slug?.current === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCar(slug);

  if (!car) {
    return {
      title: "Car not found",
      description:
        "Browse the latest quality checked cars at Galvia Motors Galway.",
    };
  }

  const title =
    [car.year, car.make, car.model].filter(Boolean).join(" ") || car.title;
  const description =
    car.description?.slice(0, 160) ??
    `Explore the ${car.title} at Galvia Motors in Galway. View vehicle details and enquire today.`;
  const image = car.images?.[0]?.asset?.url;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.galviamotors.ie/cars/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "en_IE",
      ...(image ? { images: [{ url: image, alt: car.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export async function generateStaticParams() {
  const cars = await getAllCarsOrEmpty();
  const slugs = cars.flatMap((car) =>
    car.slug?.current ? [{ slug: car.slug.current }] : [],
  );

  return slugs.length > 0 ? slugs : [{ slug: "__no-cars__" }];
}

function DetailSpec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge;
  label: string;
  value?: string | number;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <Icon aria-hidden="true" className="h-5 w-5 text-maroon" />
      <p className="mt-3 text-base font-medium text-slate-500">{label}</p>
      <p className="mt-1 wrap-break-word text-base font-bold text-slate-900">
        {value || "Not specified"}
      </p>
    </div>
  );
}

function RelatedCarCard({ car }: { car: RelatedCar }) {
  const slug = car.slug?.current;
  const image = car.images?.[0]?.asset?.url;

  return (
    <Link
      href={slug ? `/cars/${slug}` : "/browser-cars"}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
        {image ? (
          <Image
            src={image}
            alt={car.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <CarFront aria-hidden="true" className="h-12 w-12" />
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <p className="text-base font-bold uppercase tracking-wider text-maroon">
          {[car.make, car.model].filter(Boolean).join(" ")}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-12 font-bold text-slate-900 group-hover:text-maroon">
          {car.title}
        </h3>
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-base text-slate-500">
          {car.year && <span>{car.year}</span>}
          {typeof car.mileage === "number" && (
            <span>{car.mileage.toLocaleString("en-IE")} km</span>
          )}
          {car.fuelType && <span>{car.fuelType}</span>}
          {car.gearbox && <span>{car.gearbox}</span>}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="font-extrabold text-slate-950">
            {formatPrice(car.price)}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-5 w-5 text-maroon transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}

async function CarDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = await getCar(slug);

  if (!car) {
    notFound();
  }

  const isSold = car.availability === "sold";
  const allCars = await getAllCarsOrEmpty();
  const relatedCars = allCars
    .filter(
      (candidate) =>
        candidate._id !== car._id && candidate.availability !== "sold",
    )
    .map((candidate, index) => ({
      car: candidate,
      index,
      relevance:
        candidate.make && candidate.make === car.make
          ? 0
          : candidate.bodyType && candidate.bodyType === car.bodyType
            ? 1
            : 2,
    }))
    .sort((first, second) => {
      if (first.relevance !== second.relevance) {
        return first.relevance - second.relevance;
      }

      const firstCreatedAt = first.car._createdAt ?? "";
      const secondCreatedAt = second.car._createdAt ?? "";
      return (
        secondCreatedAt.localeCompare(firstCreatedAt) ||
        first.index - second.index
      );
    })
    .slice(0, 3)
    .map(({ car: relatedCar }) => relatedCar);
  const pageTitle =
    [car.year, car.make, car.model].filter(Boolean).join(" ") || car.title;
  const enquirySubject = encodeURIComponent(`Enquiry about ${car.title}`);
  const whatsappMessage = encodeURIComponent(
    `Hello, I'm interested in ${car.title}. Could you share more details?`,
  );
  const carStructuredData = {
    "@context": "https://schema.org",
    "@type": "Car",
    "@id": `https://www.galviamotors.ie/cars/${slug}#car`,
    name: pageTitle,
    ...(car.images?.length
      ? { image: car.images.map((image) => image.asset?.url).filter(Boolean) }
      : {}),
    description: car.description || `${car.title} at Galvia Motors in Galway.`,
    ...(car.make ? { brand: { "@type": "Brand", name: car.make } } : {}),
    ...(car.model ? { model: car.model } : {}),
    ...(car.year ? { vehicleModelDate: String(car.year) } : {}),
    ...(car.fuelType ? { fuelType: car.fuelType } : {}),
    ...(car.gearbox ? { vehicleTransmission: car.gearbox } : {}),
    ...(car.bodyType ? { bodyType: car.bodyType } : {}),
    ...(car.color ? { color: car.color } : {}),
    ...(typeof car.mileage === "number"
      ? {
          mileageFromOdometer: {
            "@type": "QuantitativeValue",
            value: car.mileage,
            unitCode: "KMT",
          },
        }
      : {}),
    ...(typeof car.price === "number"
      ? {
          offers: {
            "@type": "Offer",
            price: car.price,
            priceCurrency: "EUR",
            availability: isSold
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
            itemCondition: "https://schema.org/UsedCondition",
            seller: {
              "@type": "AutomotiveBusiness",
              name: "Galvia Motors",
              url: "https://www.galviamotors.ie",
            },
          },
        }
      : {}),
  };
  const structuredData = JSON.stringify(carStructuredData).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <div className="relative overflow-hidden bg-[#071722] text-white">
        <Header />
        <div className="mx-auto container px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:px-10">
          <Link
            href="/browser-cars"
            className="inline-flex items-center gap-2 text-base font-semibold text-slate-300 transition hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            Back to cars
          </Link>
          <div className="mt-7 flex flex-col gap-6 sm:mt-9 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-maroon/15 px-3 py-1 text-base font-bold uppercase tracking-wider text-red-300">
                  {[car.make, car.year].filter(Boolean).join(" · ") ||
                    "Used car"}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-base font-semibold ${
                    isSold
                      ? "bg-white/10 text-slate-300"
                      : "bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  {isSold ? "Sold" : "Available"}
                </span>
              </div>
              <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {car.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-base text-slate-300">
                <MapPin aria-hidden="true" className="h-5 w-5 text-red-400" />
                Galvia Motors, Galway
              </p>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
              <p className="text-3xl font-black tracking-tight sm:text-4xl">
                {formatPrice(car.price)}
              </p>
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
                <ShareButton
                  title={`Take a look at this ${car.title} at Galvia Motors`}
                />
                <WishlistButton carId={car._id} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="bg-slate-50 pb-16">
        <div className="mx-auto container px-5 pt-6 sm:px-8 sm:pt-8 lg:px-10">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.8fr)] lg:gap-8">
            <div className="min-w-0 space-y-6">
              <section
                aria-label="Vehicle photos"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-3"
              >
                <CarImageSlider
                  images={car.images}
                  title={car.title}
                  isSold={isSold}
                />
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-maroon">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-950">
                      Vehicle overview
                    </h2>
                    <p className="mt-1 text-base text-slate-500">
                      Key details to help you choose with confidence.
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <DetailSpec
                    icon={CalendarDays}
                    label="Year"
                    value={car.year}
                  />
                  <DetailSpec
                    icon={Gauge}
                    label="Mileage"
                    value={
                      typeof car.mileage === "number"
                        ? `${car.mileage.toLocaleString("en-IE")} km`
                        : undefined
                    }
                  />
                  <DetailSpec icon={Fuel} label="Fuel" value={car.fuelType} />
                  <DetailSpec
                    icon={Settings2}
                    label="Transmission"
                    value={car.gearbox}
                  />
                  <DetailSpec
                    icon={CarFront}
                    label="Body type"
                    value={car.bodyType}
                  />
                  <DetailSpec
                    icon={DoorOpen}
                    label="Doors"
                    value={car.doors ? `${car.doors} doors` : undefined}
                  />
                  <DetailSpec
                    icon={Palette}
                    label="Exterior colour"
                    value={car.color}
                  />
                  <DetailSpec icon={Wrench} label="Engine" value={car.engine} />
                </div>
              </section>

              {car.description && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                  <h2 className="text-xl font-extrabold text-slate-950">
                    About this car
                  </h2>
                  <p className="mt-4 whitespace-pre-line text-base leading-7 text-slate-600 sm:text-base">
                    {car.description}
                  </p>
                  {car.features && car.features.length > 0 && (
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {car.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-base font-medium text-slate-700"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ShieldCheck aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-950 text-lg">
                      Interested in this car?
                    </h2>
                    <p className="mt-1 text-base leading-6 text-slate-500">
                      Contact our Galway team for availability and more
                      information.
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  <a
                    href="tel:+353833526830"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-maroon px-4 text-base font-bold text-white transition hover:bg-maroon focus:outline-none focus:ring-4 focus:ring-red-200"
                  >
                    <Phone aria-hidden="true" className="h-5 w-5" />
                    Call Galvia Motors
                  </a>
                  <a
                    href={`mailto:info@galviamotors.ie?subject=${enquirySubject}`}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-base font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Mail aria-hidden="true" className="h-5 w-5" />
                    Email an enquiry
                  </a>
                  <a
                    href={`https://wa.me/353833526830?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-base font-bold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-center text-base text-slate-500">
                  No pressure, just helpful advice.
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-bold text-slate-950 text-lg">Visit the showroom</h2>
                <p className="mt-2 text-base leading-6 text-slate-500">
                  See this car in person at Galvia Motors in Galway.
                </p>
                <p className="mt-4 flex items-center gap-2 text-base font-semibold text-slate-700">
                  <MapPin
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-maroon"
                  />
                  Galway, Ireland
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-base font-bold text-maroon hover:text-maroon"
                >
                  Get in touch
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </Link>
              </section>
            </aside>
          </div>

          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-base font-bold uppercase tracking-[0.18em] text-maroon">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                  You might also like
                </h2>
              </div>
              <Link
                href="/browser-cars"
                className="inline-flex items-center gap-2 text-base font-bold text-maroon hover:text-maroon"
              >
                Browse all cars
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </Link>
            </div>
            {relatedCars.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedCars.map((relatedCar) => (
                  <RelatedCarCard key={relatedCar._id} car={relatedCar} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
                <p className="text-base text-slate-600">
                  There are no similar cars available right now.
                </p>
                <Link
                  href="/browser-cars"
                  className="mt-3 inline-flex items-center gap-2 text-base font-bold text-maroon hover:text-maroon"
                >
                  Browse our full inventory
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
    </>
  );
}

export default function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <CarDetailContent params={params} />
    </Suspense>
  );
}
