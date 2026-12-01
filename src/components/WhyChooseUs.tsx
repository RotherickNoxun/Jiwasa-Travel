"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, MapPin, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export default function WhyChooseUs() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].whyChooseUs;

  return (
    <section className="py-24 bg-jiwasa-darkteal/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-jiwasa-lime bg-jiwasa-darkteal/70 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/25 shadow-sm"
          >
            {t.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-3 mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            {t.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-base sm:text-lg drop-shadow-sm"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* REQ-10: Humanized Cards with Real Photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl overflow-hidden bg-white/92 backdrop-blur-md border border-white/60 shadow-jiwasa hover:shadow-jiwasa-hover transition-all duration-300 flex flex-col group"
            >
              {/* Photo Header */}
              <div className="relative h-48 w-full overflow-hidden bg-jiwasa-darkteal">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-bold px-3 py-1 rounded-full bg-jiwasa-darkteal/80 backdrop-blur-md text-jiwasa-lime border border-white/20">
                  {pillar.tag}
                </span>
              </div>

              {/* Text Description */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-jiwasa-darkteal mb-2.5 group-hover:text-jiwasa-teal transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-jiwasa-charcoal text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
