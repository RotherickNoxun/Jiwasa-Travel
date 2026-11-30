"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface NavigationContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTabState] = useState<string>("inicio");

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    if (typeof window !== "undefined") {
      window.location.hash = tab;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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
          setActiveTabState("destinos");
        } else if (hash === "testimonios") {
          setActiveTabState("resenas");
        } else if (hash === "contacto") {
          setActiveTabState("arma-tu-viaje");
        } else {
          setActiveTabState(hash);
        }
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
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
