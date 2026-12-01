"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigation } from "@/context/NavigationContext";
import { TRANSLATIONS } from "@/data/translations";
import { COMPANY_INFO } from "@/data/jiwasaData";
import { MapPin, Phone, Mail, FileText } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { SiTripadvisor } from "react-icons/si";

export default function Footer() {
  const { lang } = useLanguage();
  const { setActiveTab } = useNavigation();
  const t = TRANSLATIONS[lang];

  const handleNavClick = (tabId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(tabId);
  };

  const socialItems = [
    {
      name: "Facebook",
      url: COMPANY_INFO.socials.facebook.url,
      title: "Facebook: Jiwasa Travel - Ecoturismo",
      hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
      Icon: FaFacebookF,
    },
    {
      name: "Instagram",
      url: COMPANY_INFO.socials.instagram.url,
      title: "Instagram: @jiwasatravel",
      hoverClass: "hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]",
      Icon: FaInstagram,
    },
    {
      name: "TikTok",
      url: COMPANY_INFO.socials.tiktok.url,
      title: "TikTok: @jiwasatravel",
      hoverClass: "hover:bg-black hover:text-white hover:border-white/30",
      Icon: FaTiktok,
    },
    {
      name: "WhatsApp",
      url: COMPANY_INFO.whatsappUrl,
      title: "WhatsApp Oficial: +591 64030065",
      hoverClass: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
      Icon: FaWhatsapp,
    },
    {
      name: "TripAdvisor",
      url: COMPANY_INFO.socials.tripadvisor.url,
      title: "TripAdvisor: Jiwasa Travel La Paz",
      hoverClass: "hover:bg-[#34E0A1] hover:text-jiwasa-darkteal hover:border-[#34E0A1]",
      Icon: SiTripadvisor,
    },
  ];

  return (
    <footer className="bg-jiwasa-darkteal/90 backdrop-blur-md text-white pt-16 pb-8 border-t border-white/15">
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

            {/* Proposal 5 & REQ-15: Official Vector Social Logos with Brand Hover Colors */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {socialItems.map(({ name, url, title, hoverClass, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center transition-all duration-200 transform hover:-translate-y-0.5 shadow-xs ${hoverClass}`}
                  aria-label={`${name} Jiwasa Travel`}
                  title={title}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-jiwasa-lime">
              {t.footer.exploreTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-jiwasa-lightgray">
              <li>
                <Link href="#inicio" onClick={(e) => handleNavClick("inicio", e)} className="hover:text-white transition">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="#destinos" onClick={(e) => handleNavClick("destinos", e)} className="hover:text-white transition">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link href="#biodiversidad" onClick={(e) => handleNavClick("biodiversidad", e)} className="hover:text-white transition">
                  {t.nav.biodiversity}
                </Link>
              </li>
              <li>
                <Link href="#historia" onClick={(e) => handleNavClick("historia", e)} className="hover:text-white transition">
                  {t.nav.history}
                </Link>
              </li>
              <li>
                <Link href="#mision" onClick={(e) => handleNavClick("mision", e)} className="hover:text-white transition">
                  {t.nav.mission}
                </Link>
              </li>
              <li>
                <Link href="#resenas" onClick={(e) => handleNavClick("resenas", e)} className="hover:text-white transition">
                  {t.nav.reviews}
                </Link>
              </li>
              <li>
                <Link href="#faq" onClick={(e) => handleNavClick("faq", e)} className="hover:text-white transition">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link
                  href="#arma-tu-viaje"
                  onClick={(e) => handleNavClick("arma-tu-viaje", e)}
                  className="text-jiwasa-lime hover:underline font-bold transition"
                >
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
                <Link href="#destinos" onClick={(e) => handleNavClick("destinos", e)} className="hover:text-white transition">
                  {t.footer.conservationLinks[0]}
                </Link>
              </li>
              <li>
                <Link href="#destinos" onClick={(e) => handleNavClick("destinos", e)} className="hover:text-white transition">
                  {t.footer.conservationLinks[1]}
                </Link>
              </li>
              <li>
                <Link href="#biodiversidad" onClick={(e) => handleNavClick("biodiversidad", e)} className="hover:text-white transition">
                  {t.footer.conservationLinks[2]}
                </Link>
              </li>
              <li>
                <Link href="#mision" onClick={(e) => handleNavClick("mision", e)} className="hover:text-white transition">
                  {t.footer.conservationLinks[3]}
                </Link>
              </li>
              <li>
                <Link href="#mision" onClick={(e) => handleNavClick("mision", e)} className="hover:text-white transition">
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
                  onClick={(e) => handleNavClick("arma-tu-viaje", e)}
                  className="inline-block text-xs font-bold text-jiwasa-lime hover:underline"
                >
                  {t.footer.contactFormLink}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar with right padding so floating WhatsApp never overlaps links */}
        <div className="pt-8 pr-0 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-jiwasa-lightgray">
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
            <Link
              href="#arma-tu-viaje"
              onClick={(e) => handleNavClick("arma-tu-viaje", e)}
              className="hover:text-white flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5 text-jiwasa-lime" />
              {t.footer.complaintsBook}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
