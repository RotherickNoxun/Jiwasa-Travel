"use client";

import React from "react";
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
import { useNavigation } from "@/context/NavigationContext";

export default function Home() {
  const { activeTab } = useNavigation();

  return (
    <main className="min-h-screen bg-transparent relative z-0">
      {/* Vista de Inicio */}
      {activeTab === "inicio" && (
        <>
          <Hero />
          <AnimatedStats />
          <QuickPlanner />
        </>
      )}

      {/* Nuestros Destinos Principales & Paquetes (REQ-05, REQ-06, REQ-07, REQ-08) */}
      {(activeTab === "inicio" || activeTab === "destinos") && (
        <PackagesSection />
      )}

      {/* Formulario 'Arma tu Viaje' - REQ-13: inmediatamente después de los tours y en su propia pestaña */}
      {(activeTab === "inicio" || activeTab === "destinos" || activeTab === "arma-tu-viaje") && (
        <ContactSection />
      )}

      {/* Credenciales Institucionales con Fotos Reales (REQ-10) */}
      {activeTab === "inicio" && <WhyChooseUs />}

      {/* Explorador de Biodiversidad y Conservación de Especies (REQ-09) */}
      {activeTab === "biodiversidad" && <BiodiversityShowcase />}

      {/* Historia Institucional con Línea de Tiempo (REQ-11) */}
      {activeTab === "historia" && <HistorySection />}

      {/* Misión, Visión y Objetivos Estratégicos */}
      {activeTab === "mision" && <MissionVisionSection />}

      {/* Reseñas de TripAdvisor (REQ-12) */}
      {activeTab === "resenas" && <ReviewsSection />}

      {/* Preguntas Frecuentes (FAQ) */}
      {activeTab === "faq" && <FaqSection />}
    </main>
  );
}
