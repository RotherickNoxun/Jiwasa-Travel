"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle, Compass } from "lucide-react";
import { COMPANY_INFO } from "@/data/jiwasaData";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigation } from "@/context/NavigationContext";
import { TRANSLATIONS } from "@/data/translations";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang } = useLanguage();
  const { activeTab, setActiveTab } = useNavigation();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // REQ-02: Exact required tabs order from specifications:
  // 1. Inicio, 2. Destinos/Paquetes, 3. Biodiversidad, 4. Historia, 5. Misión y Objetivos, 6. Reseñas, 7. FAQ, 8. Arma tu Viaje (CTA)
  const navLinks = [
    { id: "inicio", name: t.nav.home, href: "#inicio" },
    { id: "destinos", name: t.nav.packages, href: "#destinos" },
    { id: "biodiversidad", name: t.nav.biodiversity, href: "#biodiversidad" },
    { id: "historia", name: t.nav.history, href: "#historia" },
    { id: "mision", name: t.nav.mission, href: "#mision" },
    { id: "resenas", name: t.nav.reviews, href: "#resenas" },
    { id: "faq", name: t.nav.faq, href: "#faq" },
  ];

  const handleLinkClick = (id: string, e?: React.MouseEvent) => {
    setIsMobileMenuOpen(false);
    setActiveTab(id);
  };

  return (
    <>
      {/* Top quick contact bar */}
      <div className="bg-jiwasa-darkteal text-white text-xs py-1.5 px-4 border-b border-jiwasa-teal/30">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-jiwasa-lime font-medium">
              <span className="w-2 h-2 rounded-full bg-jiwasa-lime animate-pulse" />
              {t.topbar.tagline}
            </span>
            <span className="hidden md:inline text-white/50">|</span>
            <span className="hidden md:inline text-white/80">
              {t.topbar.address}
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher variant="topbar" />
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="hover:text-jiwasa-lime transition-colors hidden sm:flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-jiwasa-lime" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-jiwasa-lime/20 hover:bg-jiwasa-lime hover:text-jiwasa-darkteal text-jiwasa-lime font-semibold px-2.5 py-0.5 rounded transition-all flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.topbar.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2.5"
            : "bg-white py-3 shadow-xs"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="#inicio"
              onClick={(e) => handleLinkClick("inicio", e)}
              className="flex items-center gap-3 shrink-0 group"
            >
              <div className="relative h-11 w-40 sm:h-12 sm:w-48">
                <Image
                  src="/images/logo-color.png"
                  alt="Jiwasa Travel Ecoturismo"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation - REQ-02 */}
            <nav className="hidden xl:flex items-center gap-3 2xl:gap-4.5">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(link.id, e)}
                    className={`text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors relative py-1 ${
                      isActive
                        ? "text-jiwasa-teal font-bold after:w-full"
                        : "text-jiwasa-charcoal hover:text-jiwasa-teal"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jiwasa-teal hover:after:w-full after:transition-all after:duration-300`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Language Switcher & 'Arma tu Viaje' CTA Button (REQ-02 & REQ-13) */}
            <div className="hidden xl:flex items-center gap-3 shrink-0">
              <LanguageSwitcher variant="header" />
              <Link
                href="#arma-tu-viaje"
                onClick={(e) => handleLinkClick("arma-tu-viaje", e)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full shadow-xs hover:shadow transition-all whitespace-nowrap transform hover:-translate-y-0.5 ${
                  activeTab === "arma-tu-viaje"
                    ? "bg-jiwasa-darkteal text-white ring-2 ring-jiwasa-lime"
                    : "bg-jiwasa-teal hover:bg-jiwasa-darkteal text-white"
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-jiwasa-lime shrink-0" />
                <span>{t.nav.planTrip}</span>
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <div className="xl:hidden flex items-center gap-2">
              <LanguageSwitcher variant="header" />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 rounded-lg text-jiwasa-charcoal hover:text-jiwasa-teal hover:bg-slate-100 focus:outline-none transition-colors"
                aria-label="Abrir menú de navegación"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-100 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(link.id, e)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === link.id
                      ? "bg-jiwasa-lime-soft/60 text-jiwasa-teal font-bold"
                      : "text-slate-700 hover:text-jiwasa-teal hover:bg-jiwasa-lime-soft/40"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                <Link
                  href="#arma-tu-viaje"
                  onClick={(e) => handleLinkClick("arma-tu-viaje", e)}
                  className="flex items-center justify-center gap-2 bg-jiwasa-teal text-white py-2.5 rounded-full font-semibold text-sm shadow-xs"
                >
                  <Compass className="w-4 h-4 text-jiwasa-lime" />
                  <span>{t.nav.planTrip}</span>
                </Link>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-jiwasa-lime-soft text-jiwasa-forest border border-jiwasa-lime/30 py-2.5 rounded-full font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-jiwasa-lime" />
                  <span>{t.topbar.whatsapp}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
