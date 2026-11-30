"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { BILINGUAL_REVIEWS, COMPANY_INFO } from "@/data/jiwasaData";
import { Star, Quote, ExternalLink, Award, CheckCircle } from "lucide-react";

export default function ReviewsSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const reviews = BILINGUAL_REVIEWS[lang] || BILINGUAL_REVIEWS.es;

  return (
    <section id="resenas" className="py-24 bg-white relative overflow-hidden">
      {/* Anchor alias for old links */}
      <span id="testimonios" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - REQ-12: 'Reseñas' distinction */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-jiwasa-lime-soft border border-jiwasa-lime/30 text-jiwasa-forest text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-jiwasa-lime" />
            {t.reviews.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-jiwasa-darkteal tracking-tight mb-4">
            {t.reviews.title}
          </h2>
          <p className="text-jiwasa-charcoal text-base sm:text-lg">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-jiwasa-bg border border-jiwasa-lightgray/50 rounded-2xl p-7 flex flex-col justify-between hover:shadow-jiwasa hover:border-jiwasa-teal/30 transition-all duration-300 group"
            >
              <div>
                {/* Rating stars & TripAdvisor Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-jiwasa-lightgray/50 text-jiwasa-teal flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-jiwasa-lime" />
                    TripAdvisor
                  </span>
                </div>

                {/* Quote */}
                <Quote className="w-7 h-7 text-jiwasa-teal/20 mb-2 group-hover:text-jiwasa-teal/40 transition-colors" />
                <p className="text-jiwasa-charcoal text-xs sm:text-sm leading-relaxed italic mb-6">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-jiwasa-lightgray/40 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-jiwasa-darkteal text-xs sm:text-sm">
                    {item.author}
                  </h4>
                  <p className="text-[11px] text-jiwasa-charcoal font-medium">
                    {item.country} • {item.experience}
                  </p>
                </div>
                <span className="text-[10px] text-jiwasa-charcoal/70 font-medium">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* TripAdvisor Official Banner Callout - REQ-12 */}
        <div className="bg-gradient-to-r from-jiwasa-darkteal via-jiwasa-forest to-jiwasa-darkteal rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-jiwasa border border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/20">
              <Award className="w-8 h-8 text-jiwasa-lime" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-jiwasa-lime uppercase tracking-widest">
                  TripAdvisor Travellers&apos; Choice
                </span>
                <span className="text-amber-400 font-bold text-xs">★★★★★ 5.0</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold">
                {t.reviews.tripadvisorTitle}
              </h3>
              <p className="text-xs sm:text-sm text-jiwasa-lightgray mt-1">
                {t.reviews.tripadvisorSubtitle}
              </p>
            </div>
          </div>

          <a
            href={COMPANY_INFO.socials.tripadvisor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-jiwasa-darkteal font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-md transition whitespace-nowrap"
          >
            <span>{t.reviews.tripadvisorBtn}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
