"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import {
  Car,
  Send,
//   Facebook,
//   Instagram,
//   Youtube,
  PhoneCall,
  Heart,
  Mail,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { toast } from "sonner";

// Link Column Data matching your screenshot
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Cars", href: "/cars" },
  { label: "About Us", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
  { label: 'Reviews', href: '/reviews' },
];

const informationLinks = [
  { label: 'New Arrivals', query: '?maxMileage=1' },
  { label: 'Budget Friendly', query: '?maxPrice=30000' }, // Example: Under 30k
  { label: 'Premium Range', query: '?minPrice=100000' }, // Example: Above 100k
  { label: 'Recent Models', query: '?minYear=2024' },    // Example: 2024 and newer
  { label: 'Electric Elite', query: '?fuelType=Electric' },
  { label: 'Luxury Sedans', query: '?bodyType=Sedan' },
  { label: 'Performance SUVs', query: '?bodyType=SUV' },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

// Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setCurrentYear(new Date().getFullYear());
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setEmail("");
      toast.success("Thank you for subscribing to our newsletter!");
    }, 1000);
  };

  return (
    <footer className="bg-[#051124] text-slate-300 pt-12 pb-6 border-t border-slate-800/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 lg:divide-x divide-slate-800/80"
        >
          {/* Column 1: Branding & Intro */}
          <motion.div variants={itemVariants} className="lg:col-span-4 lg:pr-6">
            <Link href="/" className="inline-flex items-center space-x-2.5 group">
              {/* <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00BBA6] to-teal-400 flex items-center justify-center text-white shadow-md">
                <Car className="w-6 h-6 stroke-2" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold text-white tracking-wider uppercase leading-none">
                  Galway Cars
                </span>
                <span className="text-[10px] text-teal-400 font-semibold tracking-widest uppercase mt-0.5">
                  Quality Used Cars
                </span>
              </div> */}
              <Image 
                src="/images/logo.png"
                alt="Galvia Motors Logo"
                width={400}
                height={150}
              />
            </Link>

            <p className="text-base text-slate-400 mt-4 leading-relaxed max-w-xs">
              Your trusted destination for quality used cars in Galway and across Ireland.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center space-x-3 mt-6">
              {[
                { icon: SiFacebook, href: "#", label: "Facebook" },
                { icon: SiInstagram, href: "#", label: "Instagram" },
                { icon: SiWhatsapp, href: "#", label: "WhatsApp" },
                { icon: SiYoutube, href: "#", label: "YouTube" },
              ].map((social, idx) => {
                const SocialIcon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#00BBA6] hover:border-[#00BBA6] transition-all duration-300"
                  >
                    <SocialIcon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
            
            <div className="flex items-center pt-5 ">
              <div className="space-x-4">
                {supportLinks.map((link, idx) => (
                  <span key={idx}>
                    <Link
                      href={link.href}
                      className="text-sm sm:text-base text-white hover:text-red-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-2 lg:px-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm sm:text-base text-slate-400 hover:text-red-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Information */}
          <motion.div variants={itemVariants} className="lg:col-span-2 lg:px-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">
              Inventory
            </h3>
            <ul className="space-y-2.5">
              {informationLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={`/cars${link.query}`}
                    className="text-sm sm:text-base text-slate-400 hover:text-red-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Support */}
          {/* <motion.div variants={itemVariants} className="lg:col-span-2 lg:px-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm sm:text-base text-slate-400 hover:text-red-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div> */}

          {/* Column 5: Stay Updated (Newsletter) */}
          <motion.div variants={itemVariants} className="lg:col-span-4 lg:pl-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2">
              Contact US
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Contact us for any inquiries or to schedule a test drive. We are here to assist you with all your car buying needs.
            </p>

            <div className="relative flex flex-col items-start gap-2">
              <Link href="tel:+35312345678" className="flex items-center space-x-2 text-white font-medium text-sm sm:text-base transition-all active:scale-[0.98]">
                <PhoneCall className="w-4 h-4" />
                <span>+353 123 456 78</span>
              </Link>
              <Link href="mailto:info@galvia-motors.ie" className="flex items-center space-x-2 text-white font-medium text-sm sm:text-base transition-all active:scale-[0.98]">
                <Mail className="w-4 h-4" />
                <span>info@galvia-motors.ie</span>
              </Link>
              <span className="flex items-center space-x-2 text-white font-medium text-sm sm:text-base transition-all active:scale-[0.98]">
                <MapPin className="w-4 h-4" />
                <span>Two Ditch, Castlegar Co. Galway (H91 EE9F)</span>
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar Divider */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-sm sm:text-base text-slate-400 gap-3">
          <p>© {currentYear} Galvia Motors. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Designed with</span>
            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
            <Link target="_blank" href="https://www.muhammad-zahid.cv">MZ Development</Link>
          </p>
        </div>

      </div>
    </footer>
  );
}