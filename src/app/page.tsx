"use client";

import React, { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import AnimatedStats from "@/components/AnimatedStats";
import QuickPlanner from "@/components/QuickPlanner";
import PackagesSection from "@/components/PackagesSection";
import BiodiversityShowcase from "@/components/BiodiversityShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import HistorySection from "@/components/HistorySection";
import MissionVisionSection from "@/components/MissionVisionSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  Compass,
  MapPin,
  Leaf,
  Calendar,
  Target,
  Award,
  HelpCircle,
  Send,
  Layers,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("inicio");
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  // Sync with URL hash for seamless bookmarking & header link navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (
        [
          "inicio",
          "destinos",
          "paquetes",
          "experiencias",
          "biodiversidad",
          "historia",
          "mision",
          "resenas",
          "testimonios",
          "faq",
          "arma-tu-viaje",
          "contacto",
        ].includes(hash)
      ) {
        if (hash === "paquetes" || hash === "experiencias") {
          setActiveTab("destinos");
        } else if (hash === "testimonios") {
          setActiveTab("resenas");
        } else if (hash === "contacto") {
          setActiveTab("arma-tu-viaje");
        } else {
          setActiveTab(hash);
        }
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // REQ-01 & REQ-02: Structured Tabs Navigation
  const tabItems = [
    { id: "inicio", label: t.nav.home, icon: Compass },
    { id: "destinos", label: t.nav.packages, icon: MapPin },
    { id: "biodiversidad", label: t.nav.biodiversity, icon: Leaf },
    { id: "historia", label: t.nav.history, icon: Calendar },
    { id: "mision", label: t.nav.mission, icon: Target },
    { id: "resenas", label: t.nav.reviews, icon: Award },
    { id: "faq", label: t.nav.faq, icon: HelpCircle },
    { id: "arma-tu-viaje", label: t.nav.planTrip, icon: Send },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    window.location.hash = id;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-jiwasa-bg">
      {/* REQ-01: Tab Navigation Bar for View Independence (eliminating long scroll fatigue) */}
      <div className="sticky top-[61px] sm:top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-jiwasa-lightgray/50 py-2.5 px-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Scrollable Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 px-1 flex-1">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-jiwasa-teal text-white shadow-xs font-bold"
                      : "text-jiwasa-charcoal hover:text-jiwasa-darkteal hover:bg-jiwasa-lime-soft/60 bg-slate-100/70"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-jiwasa-lime" : "text-jiwasa-teal"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Toggle Full Page View (Ver Todo) */}
          <button
            onClick={() => setActiveTab(activeTab === "todo" ? "inicio" : "todo")}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              activeTab === "todo"
                ? "bg-jiwasa-forest text-white border-jiwasa-forest shadow-xs font-bold"
                : "text-jiwasa-charcoal hover:text-jiwasa-darkteal bg-white border-jiwasa-lightgray/70"
            }`}
            title="Alternar entre vista de pestaña y vista continua completa"
          >
            <Layers className="w-3.5 h-3.5 text-jiwasa-teal" />
            <span>{activeTab === "todo" ? (lang === "en" ? "Tab View" : "Por Pestañas") : t.nav.viewAll}</span>
          </button>
        </div>
      </div>

      {/* Conditional Dynamic Rendering according to Selected Tab (REQ-01) */}
      {(activeTab === "inicio" || activeTab === "todo") && (
        <>
          {/* 1. Hero Cinemático con video y tipografía sobria */}
          <Hero />

          {/* 2. Métricas Animadas */}
          <AnimatedStats />

          {/* 3. Planificador Rápido */}
          <QuickPlanner />
        </>
      )}

      {/* 4. Nuestros Destinos Principales & Paquetes (REQ-05, REQ-06, REQ-07, REQ-08) */}
      {(activeTab === "inicio" || activeTab === "destinos" || activeTab === "todo") && (
        <PackagesSection />
      )}

      {/* 5. Formulario 'Arma tu Viaje' - REQ-13: Colocado inmediatamente después de los tours */}
      {(activeTab === "inicio" || activeTab === "destinos" || activeTab === "arma-tu-viaje" || activeTab === "todo") && (
        <ContactSection />
      )}

      {/* 6. Credenciales Institucionales con Fotos Reales (REQ-10) */}
      {(activeTab === "inicio" || activeTab === "todo") && (
        <WhyChooseUs />
      )}

      {/* 7. Explorador de Biodiversidad y Conservación de Especies (REQ-09) */}
      {(activeTab === "biodiversidad" || activeTab === "todo") && (
        <BiodiversityShowcase />
      )}

      {/* 8. Historia Institucional con Fotografías de Archivo (REQ-11) */}
      {(activeTab === "historia" || activeTab === "todo") && (
        <HistorySection />
      )}

      {/* 9. Misión, Visión y Objetivos Estratégicos */}
      {(activeTab === "mision" || activeTab === "todo") && (
        <MissionVisionSection />
      )}

      {/* 10. Reseñas Verificadas de TripAdvisor (REQ-12) */}
      {(activeTab === "resenas" || activeTab === "todo") && (
        <ReviewsSection />
      )}

      {/* 11. Preguntas Frecuentes (FAQ) */}
      {(activeTab === "faq" || activeTab === "todo") && (
        <FaqSection />
      )}
    </main>
  );
}
