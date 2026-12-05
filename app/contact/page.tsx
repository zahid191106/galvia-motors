import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Galvia Motors in Galway. Call, email, or visit our Castlegar showroom to ask about our cars and arrange a viewing.",
  alternates: {
    canonical: "https://www.galvia-motors.ie/contact",
  },
  openGraph: {
    title: "Contact Us | Galvia Motors",
    description:
      "Talk to the Galvia Motors team, arrange a showroom visit, or get directions to our Galway dealership.",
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

const contactOptions = [
  {
    icon: Phone,
    title: "Call our team",
    detail: "+353 83 352 6830",
    href: "tel:+353833526830",
    action: "Speak with us",
  },
  {
    icon: Mail,
    title: "Email us",
    detail: "info@galvia-motors.ie",
    href: "mailto:info@galvia-motors.ie",
    action: "Send an email",
  },
  {
    icon: MapPin,
    title: "Visit the showroom",
    detail: "Two Ditch, Castlegar, Galway",
    href: "https://maps.google.com/?q=Galvia+Motors+Castlegar+Galway",
    action: "Get directions",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />

      <main>
        <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[#051124] text-white sm:min-h-[480px]">
          <Image
            src="/images/about.webp"
            alt="Galvia Motors showroom in Galway"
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
                We&apos;re here to help
              </p>
              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s find your
                <span className="block text-red-500">next car together.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Have a question, want to arrange a viewing, or planning a visit?
                Get in touch with our friendly team in Galway.
              </p>
              <Link
                href="#contact-details"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-700"
              >
                Get in touch
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="contact-details"
          className="relative z-10 -mt-8 pb-4 sm:-mt-10"
        >
          <div className="container mx-auto grid gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            {contactOptions.map(({ icon: Icon, title, detail, href, action }) => (
              <a
                key={title}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:border-red-200 hover:shadow-xl sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-[#0F172A]">
                      {title}
                    </span>
                    <span className="mt-1 block break-words text-sm text-slate-600">
                      {detail}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-red-600">
                      {action}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
