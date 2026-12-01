"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, MessageCircle, Compass } from "lucide-react";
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
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // REQ-02: Exact required tabs order:
  // 1. Inicio, 2. Destinos/Paquetes, 3. Biodiversidad, 4. Historia, 5. Misión y Objetivos, 6. Reseñas, 7. Preguntas Frecuentes, 8. Arma tu Viaje (CTA)
  const navLinks = [
    { id: "inicio", name: t.nav.home, href: "#inicio" },
    { id: "destinos", name: t.nav.packages, href: "#destinos" },
    { id: "biodiversidad", name: t.nav.biodiversity, href: "#biodiversidad" },
    { id: "historia", name: t.nav.history, href: "#historia" },
    { id: "mision", name: t.nav.mission, href: "#mision" },
    { id: "resenas", name: t.nav.reviews, href: "#resenas" },
    { id: "faq", name: t.nav.faq, href: "#faq" },
  ];

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveTab(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-[62px] lg:h-[68px] flex items-center transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-slate-200/80"
          : "bg-white shadow-xs border-slate-100"
      }`}
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xl:gap-4">
          {/* Logo */}
          <Link
            href="#inicio"
            onClick={(e) => handleLinkClick("inicio", e)}
            className="flex items-center shrink-0 group"
          >
            <div className="relative h-10 w-32 sm:h-11 sm:w-40">
              <Image
                src="/images/logo-color.png"
                alt="Jiwasa Travel Ecoturismo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Single-Bar Tab Navigation (active tab highlighted in turquoise pill) */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
            aria-label={lang === "es" ? "Navegación principal" : "Main navigation"}
          >
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(link.id, e)}
                  className={`text-[12px] xl:text-[13px] whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 transition-all duration-200 ${
                    isActive
                      ? "bg-jiwasa-teal text-white font-semibold shadow-xs"
                      : "text-jiwasa-charcoal hover:text-jiwasa-darkteal hover:bg-jiwasa-teal-soft/60 font-medium"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: ES | EN & Arma tu Viaje CTA */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <LanguageSwitcher variant="header" />
            <Link
              href="#arma-tu-viaje"
              onClick={(e) => handleLinkClick("arma-tu-viaje", e)}
              className={`inline-flex items-center justify-center text-xs xl:text-[13px] font-semibold px-4 xl:px-5 py-2 rounded-full shadow-xs hover:shadow transition-all whitespace-nowrap transform hover:-translate-y-0.5 ${
                activeTab === "arma-tu-viaje"
                  ? "bg-jiwasa-forest text-white ring-2 ring-jiwasa-lime ring-offset-1"
                  : "bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white"
              }`}
            >
              <span>{t.nav.planTrip}</span>
            </Link>
          </div>

          {/* Mobile Right: ES | EN + Hamburger (62px single bar) */}
          <div className="lg:hidden flex items-center gap-3">
            <LanguageSwitcher variant="header" />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg text-jiwasa-darkteal hover:text-jiwasa-teal hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label={lang === "es" ? "Abrir menú de navegación" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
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
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(link.id, e)}
                  className={`py-2.5 px-3.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? "bg-jiwasa-teal text-white font-bold shadow-xs"
                      : "text-slate-700 hover:text-jiwasa-teal hover:bg-jiwasa-teal-soft/50 font-medium"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-3 mt-1 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href="#arma-tu-viaje"
                onClick={(e) => handleLinkClick("arma-tu-viaje", e)}
                className="flex items-center justify-center gap-2 bg-jiwasa-lime hover:bg-jiwasa-lime-hover text-white py-2.5 rounded-full font-semibold text-sm shadow-xs transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>{t.nav.planTrip}</span>
              </Link>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-jiwasa-teal-soft text-jiwasa-darkteal border border-jiwasa-teal/20 py-2.5 rounded-full font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-jiwasa-teal" />
                <span>{t.topbar.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
