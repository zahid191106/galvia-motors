"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

// Framer Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Message sent successfully! We'll get back to you shortly.");
    }, 1200);
  };

  return (
    <section className="py-12 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="bg-[#F3F8FC] rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-100 shadow-sm flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12"
        >
          {/* Left Column: Contact Details & Hours */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
                Visit <span className="text-red-600">Our Showroom</span> or Reach Out
              </h2>
              <p className="text-sm sm:text-base text-slate-500 mb-8 max-w-xl leading-relaxed">
                Come and explore our premium fleet of hand-picked vehicles in person. Our modern showroom is open 7 days a week, featuring a dedicated team of automotive specialists ready to assist you with vehicle viewings, trade-in valuations, and tailored finance applications.
              </p>

              {/* Contact Info List */}
              <div className="space-y-5">
                {/* Location */}
                <motion.div variants={itemVariants} className="flex items-start space-x-3.5 group">
                  <div className="w-10 h-10  sm:w-14 sm:h-14 rounded-full bg-white border border-red-300 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <MapPin className="w-5 h-5 sm:w-8 sm:h-8 stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Location</h3>
                    <p className="text-base text-slate-500 mt-0.5">Two Ditch, Castlegar Co. Galway (H91 EE9F)</p>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div variants={itemVariants} className="flex items-start space-x-3.5 group">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white border border-red-200 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <Phone className="w-5 h-5 sm:w-8 sm:h-8 stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Phone</h3>
                    <a href="tel:+353833526830" className="text-base text-slate-500 hover:text-red-600 transition-colors mt-0.5 block">
                      +353 833526830
                    </a>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div variants={itemVariants} className="flex items-start space-x-3.5 group">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white border border-red-200 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <Mail className="w-5 h-5 sm:w-8 sm:h-8 stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Email</h3>
                    <a href="mailto:info@galvia-motors.ie" className="text-base text-slate-500 hover:text-red-600 transition-colors mt-0.5 block">
                      info@galvia-motors.ie
                    </a>
                  </div>
                </motion.div>

                {/* Opening Hours */}
                <motion.div variants={itemVariants} className="flex items-start space-x-3.5 group">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white border border-red-200 shadow-sm flex items-center justify-center shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <Clock className="w-5 h-5 sm:w-8 sm:h-8 stroke-2" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Opening Hours</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Mon - Fri: 9:00 AM - 5:00 PM</p>
                    <p className="text-sm text-slate-500">Sat - Sun: Appointments only</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="w-full lg:w-145 xl:w-180 shrink-0">
            <div className="rounded-3xl overflow-hidden shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 h-96 bg-gray-200">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d458.7425064699331!2d-8.997775474740912!3d53.30731490089446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x485b915ec60a9863%3A0x58a54793a9fd935!2sPollkeen%2C%20Co.%20Galway%2C%20H91%20EE9F%2C%20Ireland!5e1!3m2!1sen!2s!4v1779615330167!5m2!1sen!2s" 
                  width="100%" height="100%" 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}