"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Overview", href: "#hero" },
  { label: "Design", href: "#design" },
  { label: "Performance", href: "#performance" },
  { label: "Technology", href: "#technology" },
  { label: "Interior", href: "#interior" },
  { label: "Specs", href: "#specs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href="#hero"
          className="navbar-logo"
          onClick={(e) => { e.preventDefault(); scrollToSection("#hero"); }}
        >
          BMW
        </a>

        <ul className="navbar-links">
          {navLinks.map((link, i) => (
            <li key={link.label}>
              <motion.a
                className="navbar-link"
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 2.7 + i * 0.08 }}
              >
                {link.label}
              </motion.a>
            </li>
          ))}
          <li>
            <motion.a
              className="navbar-cta"
              href="#cta"
              onClick={(e) => { e.preventDefault(); scrollToSection("#cta"); }}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 3.2 }}
            >
              Build & Price
            </motion.a>
          </li>
        </ul>

        <div
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
          />
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                className="mobile-menu-link"
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              className="btn-primary"
              href="#cta"
              onClick={(e) => { e.preventDefault(); scrollToSection("#cta"); }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: navLinks.length * 0.08 }}
              style={{ marginTop: "1rem" }}
            >
              <span>Build & Price</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
