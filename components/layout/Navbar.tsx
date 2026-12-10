"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Cars", href: "/browser-cars" },
  // { name: "Sell Your Car", href: "/sell" },
  // { name: "Finance", href: "/finance" },
  { name: "About Us", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  // { name: "Contact", href: "/contact" },
];

export default function Navbar({
  solid = false,
  sticky = false,
}: {
  solid?: boolean;
  sticky?: boolean;
}) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger background appearance after scrolling 30px
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full z-50 transition-all duration-300 ease-in-out ${
        solid
          ? sticky && isScrolled
            ? "fixed top-0 bg-[#0A1A24] text-white shadow-xl backdrop-blur-md"
            : "relative bg-[#0A1A24] text-white shadow-xl"
          : isScrolled
          ? "fixed top-0 bg-[#0A1A24] text-white shadow-xl backdrop-blur-md"
          : "absolute lg:top-10 bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-35 h-10 text-maroon flex items-center justify-center">
            <img src="/images/gm-logo1.png" alt="Galvia Motors Logo" />
          </div>
          {/* <div className="flex flex-col">
            <span className="text-xl font-black tracking-wider leading-none text-white font-sans">
             <span className="text-maroon"> GALVIA </span> MOTORS
            </span>
            <span className="text-xs text-center tracking-widest text-slate-300 uppercase mt-0.5 font-medium">
              Quality Used Cars
            </span>
          </div> */}
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1 text-lg font-medium transition-colors ${
                  isActive ? "text-red-600 font-bold" : "text-slate-100 hover:text-maroon"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-maroon rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Action Buttons (Right) */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link
            href="/saved"
            className="flex items-center space-x-2 text-slate-100 hover:text-maroon text-lg font-medium transition-colors"
          >
            <Heart className="w-5 h-5 text-maroon font-bold" />
            <span>Saved</span>
          </Link>

          <Link
            href="/contact"
            className="bg-maroon hover:bg-maroon text-white px-5 py-2 rounded-xl font-medium text-lg transition-all shadow-md shadow-maroon/20 active:scale-[0.98]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center space-x-4">
          <Link href="/saved" className="p-2 text-slate-100 hover:text-maroon">
            <Heart className="w-5 h-5 text-red-600" />
          </Link>
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-slate-100 hover:text-white focus:outline-none"
            aria-label="Open Mobile Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        navLinks={navLinks}
      />
    </nav>
  );
}