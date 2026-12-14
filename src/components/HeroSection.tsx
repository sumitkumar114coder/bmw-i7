"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section id="hero" ref={ref} className="hero-section">
      {/* Video Background */}
      <motion.div className="hero-video-bg" style={{ scale }}>
        <video autoPlay muted loop playsInline>
          <source src="/videos/bmw_hero.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="hero-video-overlay" />

      {/* Hero Content: Top Header & Bottom Actions (center left 100% open for 3D car) */}
      <motion.div className="hero-content hero-top" style={{ opacity, y }}>
        <motion.span
          className="hero-overline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          The Future of Driving
        </motion.span>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          THE BMW i7
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Redefining electric luxury.
        </motion.p>
      </motion.div>

      <motion.div className="hero-content hero-bottom" style={{ opacity, pointerEvents: "auto" }}>
        <motion.div
          className="hero-cta-group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <a href="#design" className="btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector("#design")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>Explore</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ position: "relative", zIndex: 1 }}>
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#cta" className="btn-secondary" onClick={(e) => { e.preventDefault(); document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" }); }}>
            Build Yours
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span>Scroll to Explore 3D</span>
          <div className="scroll-line" />
        </motion.div>
      </motion.div>
    </section>
  );
}
