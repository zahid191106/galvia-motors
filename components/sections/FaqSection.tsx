"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronDown, HelpCircle, Search, Sparkles } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

const defaultFaqs: FaqItem[] = [
  {
    id: "1",
    question: 'What types of used cars are available at Galvia Motors Galway?',
    answer: 'We stock inspected, NCT-ready used cars from premium hatchbacks and family SUVs to executive saloons, hybrids, and locally compliant imports.',
  },
  {
    id: "2",
    question: 'Can I get finance and warranty for a car bought from your Galway showroom?',
    answer: 'Yes. Galvia Motors offers flexible finance packages and warranty support for qualifying vehicles purchased from our Galway showroom.'
  },
  {
    id: "3",
    question: 'How does Galvia Motors verify car history and NCT readiness?',
    answer: 'Every car is inspected against a 35-point Galway readiness checklist, including NCT preparation, service history validation, and a full Irish compliance review.'
  },
  {
    id: "4",
    question: 'Do you sell high-quality Japanese import cars in Ireland?',
    answer: 'Yes, we specialize in premium Japanese imports. All our imported vehicles undergo full conversions to match Irish road regulations, receive comprehensive history checks, and come pre-cleared through customs.'
  },
  {
    id: "5",
    question: 'Is Vehicle Registration Tax (VRT) included in your car prices?',
    answer: 'Yes, all vehicles listed for sale at Galvia Motors have their Vehicle Registration Tax (VRT) fully paid and settled. The price you see includes all Irish registration fees.'
  },
  {
    id: "6",
    question: 'Can I trade in my old car at Galvia Motors Galway?',
    answer: 'Absolutely. We accept trade-ins and part-exchanges for all makes and models. Bring your car to our Castlegar showroom for a transparent valuation against any vehicle in our stock.'
  },
  {
    id: "7",
    question: 'Do you deliver vehicles to buyers outside of Galway?',
    answer: 'Yes, while our main showroom is in Galway, we offer secure nationwide vehicle delivery options across the Republic of Ireland for absolute buying convenience.'
  }
];

// Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("1"); // First item open by default
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = defaultFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-12 bg-white text-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-start mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently <span className="text-red-600">Asked Questions</span>
          </h2>
          {/* <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Everything you need to know about buying, financing, and trading in with us.
          </p> */}

          {/* Search Filter Input */}
          {/* <div className="relative mt-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. warranty, finance)..."
              className="w-full max-w-md mx-auto pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#00BBA6] focus:bg-white transition-all shadow-sm"
            />
          </div> */}
        </div>

        {/* Accordion Container Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="bg-[#F3F8FC] rounded-3xl p-4 sm:p-8 border border-slate-100 shadow-sm space-y-3"
        >
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <motion.div
                  key={faq.id}
                  variants={itemVariants}
                  className="bg-white rounded-2xl border border-slate-100/90 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-4 focus:outline-none group"
                  >
                    <span className="text-base font-bold text-[#0F172A] group-hover:text-red-600 transition-colors">
                      {faq.question}
                    </span>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-red-600 text-white rotate-180"
                          : "bg-slate-100 text-slate-500 group-hover:bg-teal-50 group-hover:text-red-600"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </button>

                  {/* Animated Answer Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                      >
                        <div className="px-4 pb-5 pt-0 sm:px-5 sm:pb-5 text-sm sm:text-base text-slate-500 leading-relaxed border-t border-slate-50 mt-1">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-8">
              <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-medium">
                No matching questions found for "{searchQuery}".
              </p>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}