import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="hidden lg:block bg-[#05131D] text-slate-300 text-sm py-2.5 border-b border-slate-800/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Side: Address & Hours */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-1.5">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>Galway, Ireland</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Mon - Sat: 9:00 AM - 5:00 PM</span>
          </div>
        </div>

        {/* Right Side: Phone, Email & Social Icons */}
        <div className="flex items-center space-x-6">
          <a
            href="tel:+353833526830"
            className="flex items-center space-x-1.5 hover:text-teal-400 transition-colors"
          >
            <Phone className="w-4 h-4 text-slate-400" />
            <span>+353 833526830</span>
          </a>
          <span className="text-slate-700">|</span>
          <a
            href="mailto:info@galvia-motors.ie"
            className="flex items-center space-x-1.5 hover:text-teal-400 transition-colors"
          >
            <Mail className="w-4 h-4 text-slate-400" />
            <span>info@galvia-motors.ie</span>
          </a>

          {/* Social Icons */}
          <div className="flex items-center space-x-3.5 pl-4 border-l border-slate-800">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/353833526830"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href="https://www.tiktok.com/@galviamotors?_r=1&_t=ZN-980ZDse4EZ4"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tiktok"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <FaTiktok className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}