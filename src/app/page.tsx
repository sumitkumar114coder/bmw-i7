"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import CarExperience3D from "@/components/CarExperience3D";
import ScrollySections from "@/components/ScrollySections";
import ExtendedSections from "@/components/ExtendedSections";

export default function Home() {
  const [currentStage, setCurrentStage] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;
      setScrollProgress(progress);

      // Section positions detection
      const design = document.getElementById("design");
      const performance = document.getElementById("performance");
      const technology = document.getElementById("technology");
      const interior = document.getElementById("interior");
      const specs = document.getElementById("specs");

      const scrollPos = scrollY + window.innerHeight * 0.4;

      if (specs && scrollPos >= specs.offsetTop) {
        setCurrentStage(5);
      } else if (interior && scrollPos >= interior.offsetTop) {
        setCurrentStage(4);
      } else if (technology && scrollPos >= technology.offsetTop) {
        setCurrentStage(3);
      } else if (performance && scrollPos >= performance.offsetTop) {
        setCurrentStage(2);
      } else if (design && scrollPos >= design.offsetTop) {
        setCurrentStage(1);
      } else {
        setCurrentStage(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main style={{ position: "relative", backgroundColor: "var(--bmw-black)", minHeight: "100vh" }}>
      {/* Cinematic BMW Preloader */}
      <LoadingScreen />

      {/* Persistent Luxury Navigation */}
      <Navbar />

      {/* Three.js Scroll-Controlled 3D WebGL Vehicle Experience */}
      <CarExperience3D currentStage={currentStage} scrollProgress={scrollProgress} />

      {/* Hero Video & Grand Welcome */}
      <HeroSection />

      {/* Scrollytelling Sections (Design, Performance, Tech, Interior, Specs, Final CTA) */}
      <ScrollySections onSectionInView={(idx) => setCurrentStage(idx)} />

      {/* Extended Rich Luxury Website (Configurator, Hans Zimmer Audio, Timeline, VIP Booking, Footer) */}
      <ExtendedSections />
    </main>
  );
}
