import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MoveTopButton from "../components/MoveTopButton";
import ScrollProgress from "../components/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.galvia-motors.ie"),
  title: {
    default: "Galvia Motors | Premium Car Dealership",
    template: "%s | Galvia Motors Ireland",
  },
  description: "Galvia Motors is a premium Irish used car dealership based in Galway, serving Galway and Ireland with trusted NCT-ready vehicles, finance, and service history.",
  keywords: [
    "Galvia Motors",
    "used cars Ireland",
    "Galway car dealership",
    "premium used cars",
    "Irish car finance",
    "NCT ready cars",
    "SIMI dealer",
  ],
  authors: [{ name: "Galvia Motors Ireland", url: "https://www.galvia-motors.ie" }],
  alternates: {
    canonical: "/",
    languages: {
      "en-IE": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2280%22 font-family=%22Arial, sans-serif%22 font-weight=%22bold%22><tspan fill=%22%23ef4444%22>G</tspan><tspan fill=%22%231f2937%22>M</tspan></text></svg>",
    shortcut: "/logo-car.png",
    apple: "/logo-car.png",
  },
  openGraph: {
    title: "Galvia Motors Ireland",
    description: "A trusted Galway car dealership offering verified used cars with full NCT history and Irish compliance.",
    url: "https://www.galvia-motors.ie",
    siteName: "Galvia Motors",
    locale: "en_IE",
    type: "website",
    images: [
      {
        url: "/logo-car.png",
        width: 1200,
        height: 630,
        alt: "Galvia Motors Ireland logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galvia Motors Ireland",
    description: "Find verified used cars from Galway, Ireland with transparent pricing, finance and full service history.",
    images: ["/logo-car.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50/50">
        {children}
        <ScrollProgress />
        <MoveTopButton />

        {/* comment this when maintenance complete and uncomment above */}
        {/* <Maintenance /> */}
      </body>
    </html>
  );
}
