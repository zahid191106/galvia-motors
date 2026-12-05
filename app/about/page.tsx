import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ClipboardCheck,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Get to know Galvia Motors, a Galway car dealership helping drivers across Ireland find quality used cars with clear information and friendly local support.",
  alternates: {
    canonical: "https://www.galvia-motors.ie/about",
  },
  openGraph: {
    title: "About Us | Galvia Motors",
    description:
      "Discover Galvia Motors in Galway and our straightforward approach to finding your next car.",
    type: "website",
    locale: "en_IE",
    images: [
      {
        url: "/images/about.webp",
        alt: "Galvia Motors showroom in Galway",
      },
    ],
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Quality you can trust",
    description:
      "We take care in selecting and checking our vehicles, so you can make your decision with confidence.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear information",
    description:
      "Straightforward details and honest answers help you understand the car and the buying process.",
  },
  {
    icon: Handshake,
    title: "Friendly local support",
    description:
      "Our Galway team is here to help with viewings, questions, trade-ins and the next steps.",
  },
  {
    icon: Sparkles,
    title: "Support beyond the sale",
    description:
      "We want finding your next car to feel simple, from your first enquiry through to driving away.",
  },
];

const steps = [
  {
    number: "01",
    title: "Find the right car",
    description:
      "Explore our available cars online or visit our Galway showroom to see them in person.",
  },
  {
    number: "02",
    title: "Get the details",
    description:
      "Ask our team about a vehicle, arrange a viewing and talk through your options.",
  },
  {
    number: "03",
    title: "Make it yours",
    description:
      "When you are ready, we will help guide you through the purchase and get you on your way.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main>
        <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-[#051124] text-white sm:min-h-[600px]">
          <Image
            src="/images/about.webp"
            alt="Galvia Motors showroom and selection of cars"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center -z-20"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#051124]/95 via-[#051124]/75 to-[#051124]/25" />

          <div className="container mx-auto px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-red-400">
                <span className="h-px w-8 bg-red-500" />
                About Galvia Motors
              </p>
              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                A better way to find
                <span className="block text-red-500">your next car.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                We are a Galway car dealership helping drivers across Ireland
                find quality used cars with clear information and friendly,
                local support.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/browser-cars"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-700"
                >
                  Browse our cars
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </Link>
                <a
                  href="#our-story"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Get to know us
                  <ArrowDown aria-hidden="true" className="h-5 w-5" />
                </a>
              </div>
              <p className="mt-8 text-sm font-medium text-slate-300">
                Proudly based in Galway, serving all of Ireland
              </p>
            </div>
          </div>
        </section>

        <section id="our-story" className="bg-white py-16 text-slate-900 sm:py-20">
          <div className="container mx-auto grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl shadow-lg sm:min-h-[440px]">
              <Image
                src="/images/about.webp"
                alt="Inside the Galvia Motors showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051124]/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-xl border border-white/20 bg-[#690202]/80 px-4 py-3 text-white backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Come and see us
                </p>
                <p className="mt-1 font-bold">Castlegar, Galway</p>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-600">
                Our story
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                Local knowledge.
                <span className="block text-red-600">A straightforward experience.</span>
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                At Galvia Motors, we believe choosing a car should feel
                exciting, not complicated. From our showroom in Castlegar,
                Galway, we bring together a carefully selected range of used
                cars and a team ready to help you find one that suits your
                needs.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Whether you are buying your first car, upgrading for the
                family, or looking for something special, we will take the time
                to answer your questions and make the details clear. We also
                offer flexible finance options and nationwide delivery for
                customers across Ireland.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Quality checked vehicles",
                  "Transparent pricing",
                  "Expert local advice",
                  "After-sales support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-semibold text-slate-700"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                      <Check aria-hidden="true" className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/browser-cars"
                className="mt-8 inline-flex items-center gap-2 font-bold text-red-600 transition hover:text-red-700"
              >
                Explore our available cars
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-600">
                What matters to us
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                A dealership experience built around you
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Good service starts with listening. These are the principles
                that guide how we help every customer.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 text-slate-900 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-600">
                  The way we work
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                  Simple from start to finish
                </h2>
              </div>
              <p className="max-w-md leading-relaxed text-slate-600">
                We are here to make it easier to find a car you feel good about
                driving.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <p className="text-sm font-extrabold tracking-widest text-red-600">
                    {step.number}
                  </p>
                  <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#690202] py-14 text-white sm:py-16">
          <div className="container mx-auto flex flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-400">
                Come say hello
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Your next car could be waiting in Galway.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Visit our showroom in Castlegar or talk to our team. We would
                be happy to help you take the next step.
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:gap-6">
                <a
                  href="https://maps.google.com/?q=Galvia+Motors+Castlegar+Galway"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4 text-red-400" />
                  Two Ditch, Castlegar, Galway
                </a>
                <a
                  href="tel:+353833526830"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-red-400" />
                  +353 83 352 6830
                </a>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/browser-cars"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 font-bold text-white transition hover:bg-red-700"
              >
                Browse cars
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </Link>
              <a
                href="tel:+353833526830"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Call our team
                <Phone aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
