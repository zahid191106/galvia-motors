"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="bg-[#0A1A24] text-white border-slate-800 w-80 p-0 flex flex-col justify-between">
        
        {/* Header & Navigation */}
        <div className="p-6">
          <SheetHeader className="text-left mb-6">
            <SheetTitle className="text-white text-lg font-bold">
              GALVIA MOTORS
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className={`text-base font-bold transition-colors py-1 ${
                    isActive ? "text-red-600 border-l-2 border-red-600 pl-3" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/contact"
              onClick={onClose}
              className="block w-full text-center bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium text-sm transition-all shadow-md"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Footer Contact Details */}
        <div className="p-6 border-t border-slate-800/80 bg-[#05131D] text-sm text-slate-400 space-y-3">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-red-600" />
            <span>Galway, Ireland</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-red-600" />
            <span>(091) 123 456</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-red-600" />
            <span>info@galwaycars.ie</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-red-600 text-start" />
            <span>Mon - Sat: 9:00 AM - 5:00 PM</span>
          </div>

          <div className="flex items-center space-x-4 pt-3 text-slate-300">
            <a href="#" className="hover:text-red-600 text-xl"><FaFacebookF /></a>
            <a href="#" className="hover:text-red-600 text-xl"><FaInstagram /></a>
            <a href="https://wa.me/353833526830" className="hover:text-red-600 text-xl"><FaWhatsapp /></a>
            <a href="https://www.tiktok.com/@galviamotors?_r=1&_t=ZN-980ZDse4EZ4" className="hover:text-red-600 text-xl"><FaTiktok /></a>
          </div>
        </div>

      </SheetContent>
    </Sheet>
  );
}