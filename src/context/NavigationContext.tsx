"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface NavigationContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

const normalizeTab = (hash: string): string | null => {
  const clean = hash.replace("#", "");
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
    ].includes(clean)
  ) {
    if (clean === "paquetes" || clean === "experiencias") return "destinos";
    if (clean === "testimonios") return "resenas";
    if (clean === "contacto") return "arma-tu-viaje";
    return clean;
  }
  return null;
};

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTabState] = useState<string>("inicio");

  const setActiveTab = (tab: string) => {
    const normalized = normalizeTab(tab) || "inicio";
    setActiveTabState(normalized);
    if (typeof window !== "undefined") {
      if (window.location.hash !== `#${normalized}`) {
        window.history.pushState(null, "", `#${normalized}`);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleHash = () => {
      const normalized = normalizeTab(window.location.hash);
      if (normalized) {
        setActiveTabState(normalized);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("popstate", handleHash);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("popstate", handleHash);
    };
  }, []);

  return (
    <NavigationContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}
