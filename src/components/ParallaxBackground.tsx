"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // Smooth vertical displacement as the user scrolls down the page
  const y = useTransform(smoothProgress, [0, 1], ["0%", "-26%"]);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-jiwasa-darkteal-dark"
      aria-hidden="true"
    >
      <motion.div
        style={{ y }}
        className="relative w-full h-[140vh] -top-[2vh] will-change-transform"
      >
        <Image
          src="https://lh3.googleusercontent.com/d/1H0-fDlc3ycQk62MnjKjDmxOgvzrgvfhj=w2000"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Subtle atmospheric dark-teal veil for balanced contrast across all sections */}
      <div className="absolute inset-0 bg-gradient-to-b from-jiwasa-darkteal/35 via-jiwasa-darkteal/25 to-jiwasa-darkteal-dark/55" />
    </div>
  );
}
