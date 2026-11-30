"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { COMPANY_INFO } from "@/data/jiwasaData";
import {
  MapPin,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

export default function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-jiwasa-darkteal text-white pt-16 pb-8 border-t border-jiwasa-teal/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative h-14 w-56">
              <Image
                src="/images/logo-white.png"
                alt="Jiwasa Travel Ecoturismo Logo Blanco"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-jiwasa-lightgray text-xs sm:text-sm leading-relaxed max-w-sm">
              {COMPANY_INFO.tagline[lang]}.{" "}
              {lang === "en"
                ? "Ecotourism and mountaineering tour operator in Bolivia, committed to biodiversity conservation, regenerative travel, and sustainable local community development."
                : "Operadora de ecoturismo y montañismo en Bolivia, comprometida con la conservación de la biodiversidad, el turismo regenerativo y el desarrollo de las comunidades locales."}
            </p>

            {/* Official Social Icons - REQ-15 */}
            <div className="pt-2 flex items-center gap-2.5">
              {/* Facebook */}
              <a
                href={COMPANY_INFO.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal transition-colors flex items-center justify-center text-white"
                aria-label="Facebook Jiwasa Travel"
                title="Facebook: Jiwasa Travel - Ecoturismo"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={COMPANY_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal transition-colors flex items-center justify-center text-white"
                aria-label="Instagram Jiwasa Travel"
                title="Instagram: @jiwasatravel"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={COMPANY_INFO.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal transition-colors flex items-center justify-center text-white"
                aria-label="TikTok Jiwasa Travel"
                title="TikTok: @jiwasatravel"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>

              {/* TripAdvisor */}
              <a
                href={COMPANY_INFO.socials.tripadvisor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal transition-colors flex items-center justify-center text-white"
                aria-label="TripAdvisor Jiwasa Travel"
                title="TripAdvisor: Jiwasa Travel"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-5.5 13.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zm11 0c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal transition-colors flex items-center justify-center text-white"
                aria-label="WhatsApp Jiwasa Travel"
                title="WhatsApp Oficial"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086.159.058 1.011.477 1.184.564.173.086.289.13.332.202.043.072.043.419-.101.824z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-jiwasa-lime">
              {t.footer.exploreTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-jiwasa-lightgray">
              <li>
                <Link href="#inicio" className="hover:text-white transition">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="#destinos" className="hover:text-white transition">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link href="#biodiversidad" className="hover:text-white transition">
                  {t.nav.biodiversity}
                </Link>
              </li>
              <li>
                <Link href="#historia" className="hover:text-white transition">
                  {t.nav.history}
                </Link>
              </li>
              <li>
                <Link href="#mision" className="hover:text-white transition">
                  {t.nav.mission}
                </Link>
              </li>
              <li>
                <Link href="#resenas" className="hover:text-white transition">
                  {t.nav.reviews}
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link href="#arma-tu-viaje" className="text-jiwasa-lime hover:underline font-bold transition">
                  {t.nav.planTrip} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecoturismo & Santuarios */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-jiwasa-lime">
              {t.footer.conservationTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-jiwasa-lightgray">
              <li>
                <Link href="#destinos" className="hover:text-white transition">
                  {t.footer.conservationLinks[0]}
                </Link>
              </li>
              <li>
                <Link href="#destinos" className="hover:text-white transition">
                  {t.footer.conservationLinks[1]}
                </Link>
              </li>
              <li>
                <Link href="#biodiversidad" className="hover:text-white transition">
                  {t.footer.conservationLinks[2]}
                </Link>
              </li>
              <li>
                <Link href="#mision" className="hover:text-white transition">
                  {t.footer.conservationLinks[3]}
                </Link>
              </li>
              <li>
                <Link href="#mision" className="hover:text-white transition">
                  {t.footer.conservationLinks[4]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-jiwasa-lime">
              {t.footer.officeTitle}
            </h4>
            <div className="space-y-2.5 text-xs text-jiwasa-lightgray">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-jiwasa-lime shrink-0 mt-0.5" />
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {COMPANY_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-jiwasa-lime shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-jiwasa-lime shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="#arma-tu-viaje"
                  className="inline-block text-xs font-bold text-jiwasa-lime hover:underline"
                >
                  {t.footer.contactFormLink}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-jiwasa-lightgray">
          <p>
            © {new Date().getFullYear()} Jiwasa Travel – Ecoturismo. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="hover:text-white cursor-pointer">
              {t.footer.terms}
            </span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">
              {t.footer.privacy}
            </span>
            <span>•</span>
            <Link href="#arma-tu-viaje" className="hover:text-white flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-jiwasa-lime" />
              {t.footer.complaintsBook}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
