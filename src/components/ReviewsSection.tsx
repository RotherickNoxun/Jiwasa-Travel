"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { BILINGUAL_REVIEWS, COMPANY_INFO } from "@/data/jiwasaData";
import { Star, ExternalLink, ArrowRight } from "lucide-react";
import { SiTripadvisor } from "react-icons/si";

export default function ReviewsSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const reviews = BILINGUAL_REVIEWS[lang] || BILINGUAL_REVIEWS.es;

  return (
    <section
      id="resenas"
      className="py-20 sm:py-24 bg-jiwasa-darkteal/45 relative overflow-hidden"
    >
      {/* Anchor alias for old links */}
      <span id="testimonios" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Proposal 6 & REQ-12: Clear TripAdvisor provenance */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-jiwasa-darkteal/70 backdrop-blur-md border border-white/25 text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <SiTripadvisor className="w-4 h-4 text-[#34E0A1]" />
            <span>{t.reviews.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {t.reviews.title}
          </h2>
          <p className="text-white/90 text-base sm:text-lg drop-shadow-sm">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Reviews Cards Grid: each card links directly to TripAdvisor */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviews.map((item) => {
            const targetUrl = item.reviewUrl || COMPANY_INFO.socials.tripadvisor.url;
            return (
              <div
                key={item.id}
                className="bg-white/92 backdrop-blur-md border border-white/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-jiwasa hover:border-jiwasa-lime/60 transition-all duration-300 group"
              >
                <div>
                  {/* 5 Golden Stars */}
                  <div className="flex items-center gap-1 text-amber-500 mb-4" aria-label={`${item.rating} / 5`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-jiwasa-charcoal text-xs sm:text-sm leading-relaxed italic mb-6">
                    &quot;{item.quote}&quot;
                  </p>
                </div>

                {/* Author, Country · Date & Verifiable TripAdvisor Link */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <h4 className="font-bold text-jiwasa-darkteal text-sm">
                      {item.author}
                    </h4>
                    <p className="text-xs text-jiwasa-charcoal/85 mt-0.5">
                      {item.country} · {item.date}
                    </p>
                    <p className="text-[11px] text-jiwasa-teal font-medium mt-0.5">
                      {item.experience}
                    </p>
                  </div>

                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-jiwasa-teal hover:text-jiwasa-darkteal transition-colors group/link"
                  >
                    <span>{t.reviews.readOnTripadvisor}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* TripAdvisor Official Banner Callout */}
        <div className="bg-gradient-to-r from-jiwasa-darkteal via-jiwasa-forest to-jiwasa-darkteal rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-jiwasa border border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#34E0A1]/15 backdrop-blur-sm flex items-center justify-center shrink-0 border border-[#34E0A1]/30">
              <SiTripadvisor className="w-8 h-8 text-[#34E0A1]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-[#34E0A1] uppercase tracking-widest">
                  TripAdvisor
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
            className="inline-flex items-center gap-2 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-md transition whitespace-nowrap"
          >
            <span>{t.reviews.tripadvisorBtn}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
