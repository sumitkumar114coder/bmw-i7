"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// Colors for the configurator
const exteriorColors = [
  { name: "Black Sapphire Metallic", hex: "#0a0a0a", price: 0 },
  { name: "Frozen Pure Grey", hex: "#4a4d52", price: 3600 },
  { name: "Tanzanite Blue II", hex: "#0d2b5c", price: 1950 },
  { name: "Aventurin Red Metallic", hex: "#5a0f1d", price: 1950 },
  { name: "Oxide Grey Metallic", hex: "#6e6d68", price: 0 },
];

const wheelOptions = [
  { name: '21" M Aerodynamic Jet Black', size: '21"', price: 1300 },
  { name: '20" Aerodynamic Midnight Bicolor', size: '20"', price: 0 },
  { name: '21" BMW Individual Multispoke', size: '21"', price: 1800 },
];

const interiorTrims = [
  { name: "BMW Individual Amarone Merino Leather", color: "#4a1923" },
  { name: "Tartufo Full Merino Leather", color: "#8a4f28" },
  { name: "Smoke White Merino Leather with Light Grey Cashmere", color: "#d9d5ce" },
  { name: "Black Merino Leather with M Carbon Fiber", color: "#141414" },
];

export default function ExtendedSections() {
  const [selectedColor, setSelectedColor] = useState(exteriorColors[0]);
  const [selectedWheel, setSelectedWheel] = useState(wheelOptions[0]);
  const [selectedTrim, setSelectedTrim] = useState(interiorTrims[0]);
  const [activeSoundMode, setActiveSoundMode] = useState("Sport");
  const [submittedBooking, setSubmittedBooking] = useState(false);
  const [bookingData, setBookingData] = useState({ name: "", email: "", city: "" });

  const basePrice = 105700;
  const totalPrice = basePrice + selectedColor.price + selectedWheel.price;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedBooking(true);
  };

  return (
    <div className="extended-sections-wrapper" style={{ position: "relative", zIndex: 3, background: "var(--bmw-dark)" }}>
      {/* 1. INTERACTIVE BESPOKE CONFIGURATOR */}
      <section id="configurator" className="content-section" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="content-header">
          <span className="section-overline">BMW Individual Studio</span>
          <h2 className="section-title">Configure Your Flagship</h2>
          <p className="section-description">
            Customize exterior shades, high-aerodynamic forged wheels, and bespoke cabin appointments.
            Personalize your ultimate statement of electrified distinction.
          </p>
        </div>

        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "3rem", alignItems: "center" }}>
          {/* Car Visualizer Preview */}
          <div style={{ position: "relative", borderRadius: "var(--radius-2xl)", overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", background: "#050505", minHeight: "420px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "100%", height: "360px" }}>
              <Image
                src="/images/bmw_hero.jpg"
                alt="BMW Configurator"
                fill
                style={{ objectFit: "contain", filter: selectedColor.hex === "#5a0f1d" ? "hue-rotate(300deg)" : selectedColor.hex === "#0d2b5c" ? "hue-rotate(20deg)" : "none" }}
              />
            </div>
            
            {/* Real-time Config Ribbon */}
            <div style={{ padding: "1.2rem 2rem", background: "rgba(0,0,0,0.85)", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--bmw-gray-400)" }}>Selected Specification</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--bmw-white)" }}>{selectedColor.name}</h4>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--bmw-gray-400)" }}>Estimated MSRP</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--bmw-blue-light)" }} suppressHydrationWarning>
                  ${totalPrice.toLocaleString("en-US")}
                </h3>
              </div>
            </div>
          </div>

          {/* Configuration Controls */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* 1. Paint Finishes */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                <h4 style={{ fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600 }}>1. Exterior Paint Finish</h4>
                <span style={{ fontSize: "0.8rem", color: "var(--bmw-blue-light)" }}>
                  {selectedColor.price === 0 ? "Included" : `+$${selectedColor.price}`}
                </span>
              </div>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {exteriorColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      backgroundColor: color.hex,
                      border: selectedColor.name === color.name ? "3px solid var(--bmw-blue)" : "2px solid rgba(255,255,255,0.2)",
                      transform: selectedColor.name === color.name ? "scale(1.15)" : "scale(1)",
                      transition: "all 0.2s ease",
                      boxShadow: selectedColor.name === color.name ? "0 0 15px var(--bmw-blue-glow)" : "none",
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* 2. Wheel Design */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                <h4 style={{ fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600 }}>2. Wheel Options</h4>
                <span style={{ fontSize: "0.8rem", color: "var(--bmw-blue-light)" }}>
                  {selectedWheel.price === 0 ? "Included" : `+$${selectedWheel.price}`}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {wheelOptions.map((wheel) => (
                  <button
                    key={wheel.name}
                    onClick={() => setSelectedWheel(wheel)}
                    style={{
                      padding: "0.85rem 1.25rem",
                      borderRadius: "var(--radius-md)",
                      background: selectedWheel.name === wheel.name ? "rgba(0,102,255,0.12)" : "rgba(255,255,255,0.03)",
                      border: selectedWheel.name === wheel.name ? "1px solid var(--bmw-blue)" : "1px solid rgba(255,255,255,0.06)",
                      color: "var(--bmw-white)",
                      textAlign: "left",
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.875rem",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span>{wheel.name}</span>
                    <span style={{ color: "var(--bmw-gray-400)" }}>{wheel.price === 0 ? "$0" : `+$${wheel.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Interior Upholstery */}
            <div>
              <h4 style={{ fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>
                3. Bespoke Interior Upholstery
              </h4>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                {interiorTrims.map((trim) => (
                  <button
                    key={trim.name}
                    onClick={() => setSelectedTrim(trim)}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: trim.color,
                      border: selectedTrim.name === trim.name ? "2px solid var(--bmw-blue)" : "1px solid rgba(255,255,255,0.2)",
                      transform: selectedTrim.name === trim.name ? "scale(1.15)" : "scale(1)",
                      transition: "all 0.2s ease",
                      boxShadow: selectedTrim.name === trim.name ? "0 0 15px var(--bmw-blue-glow)" : "none",
                    }}
                    title={trim.name}
                  />
                ))}
              </div>
            </div>

            <button
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "1rem" }}
              onClick={() => alert(`Your custom BMW i7 (${selectedColor.name}, ${selectedWheel.name}) build summary saved!`)}
            >
              <span>Save & Send Specification</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. HANS ZIMMER ICONICSOUNDS ELECTRIC */}
      <section className="content-section" style={{ background: "linear-gradient(to bottom, #000000, #080c14)" }}>
        <div className="content-header">
          <span className="section-overline" style={{ color: "var(--bmw-blue-light)" }}>Acoustic Artistry</span>
          <h2 className="section-title">BMW IconicSounds Electric</h2>
          <p className="section-description">
            Co-composed by Academy Award winner Hans Zimmer. Transforming electrical acceleration
            into an immersive, emotive acoustic symphony tailored to every throttle application.
          </p>
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "var(--radius-2xl)", padding: "3rem" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            {["Comfort", "Sport", "Expressive", "Relax"].map((mode) => (
              <button
                key={mode}
                onClick={() => setActiveSoundMode(mode)}
                style={{
                  padding: "0.75rem 1.8rem",
                  borderRadius: "var(--radius-full)",
                  background: activeSoundMode === mode ? "var(--bmw-blue)" : "rgba(255,255,255,0.05)",
                  color: "var(--bmw-white)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  transition: "all 0.3s ease",
                  boxShadow: activeSoundMode === mode ? "var(--shadow-glow-blue)" : "none",
                }}
              >
                {mode} Mode
              </button>
            ))}
          </div>

          {/* Equalizer Waveform Visualization */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "100px", marginBottom: "2rem" }}>
            {Array.from({ length: 32 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: activeSoundMode === "Sport" 
                    ? [15, 80 + Math.sin(i) * 20, 25, 95] 
                    : activeSoundMode === "Expressive"
                    ? [20, 60 + Math.cos(i) * 30, 40]
                    : [10, 35, 18, 40],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2 + (i % 5) * 0.2,
                  repeatType: "reverse",
                }}
                style={{
                  width: "5px",
                  borderRadius: "4px",
                  background: activeSoundMode === "Sport" ? "var(--bmw-m-red)" : "var(--bmw-blue)",
                }}
              />
            ))}
          </div>

          <p style={{ textAlign: "center", color: "var(--bmw-gray-300)", fontSize: "0.95rem", maxWidth: "600px", margin: "0 auto" }}>
            {activeSoundMode === "Sport" && "High-octane energetic acoustic curves designed to reflect linear torque output and rapid throttle response."}
            {activeSoundMode === "Comfort" && "Harmonic, understated auditory backdrop designed for tranquil highway cruising and relaxed serenity."}
            {activeSoundMode === "Expressive" && "Bright, melodic frequency patterns accentuating each steering input and regenerative braking event."}
            {activeSoundMode === "Relax" && "Soothing ambient acoustic soundscapes engineered to reduce driver fatigue over transcontinental journeys."}
          </p>
        </div>
      </section>

      {/* 3. INNOVATION & HERITAGE TIMELINE */}
      <section className="timeline-section">
        <div className="content-header">
          <span className="section-overline">7 Generations of Prestige</span>
          <h2 className="section-title">The Evolution of the 7</h2>
          <p className="section-description">
            For nearly five decades, the BMW 7 Series has served as the technological vanguard
            of the automotive world.
          </p>
        </div>

        <div className="timeline">
          {[
            {
              year: "1977 — E23",
              title: "The Genesis of Flagship Luxury",
              desc: "First automotive platform with onboard computer check control and electronic speedometer integration.",
            },
            {
              year: "1994 — E38",
              title: "The Digital Pioneer",
              desc: "Europe's first passenger car to debut integrated satellite GPS navigation and curtain side airbags.",
            },
            {
              year: "2015 — G11",
              title: "Carbon Core & Gesture Interaction",
              desc: "Aerospace-derived Carbon Core construction saving 130 kg and introducing worldwide first 3D gesture controls.",
            },
            {
              year: "2024+ — G70 / i7",
              title: "Redefining Electric Luxury",
              desc: "Zero-emission dual-motor velocity, 31.3″ 8K Theater Screen, and Level 3 Highway Assistant automated driving.",
            },
          ].map((item) => (
            <div key={item.year} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FOUR-PILLAR LUXURY FEATURE STRIP */}
      <div className="feature-strip">
        <div className="feature-strip-item">
          <div className="feature-strip-icon">🛡️</div>
          <h4 className="feature-strip-title">8-Year Battery Warranty</h4>
          <p className="feature-strip-desc">100,000 miles comprehensive factory warranty on all high-voltage storage units.</p>
        </div>
        <div className="feature-strip-item">
          <div className="feature-strip-icon">⚡</div>
          <h4 className="feature-strip-title">Electrify America</h4>
          <p className="feature-strip-desc">3 years of complimentary 30-minute DC fast charging sessions across nationwide networks.</p>
        </div>
        <div className="feature-strip-item">
          <div className="feature-strip-icon">📱</div>
          <h4 className="feature-strip-title">BMW Digital Key Plus</h4>
          <p className="feature-strip-desc">Ultra-Wideband smartphone proximity detection unlocks and prepares your cabin automatically.</p>
        </div>
        <div className="feature-strip-item">
          <div className="feature-strip-icon">✨</div>
          <h4 className="feature-strip-title">BMW Concierge Services</h4>
          <p className="feature-strip-desc">24/7 personalized luxury lifestyle assistance, fine dining reservations, and hotel itineraries.</p>
        </div>
      </div>

      {/* 5. VIP TEST DRIVE CONCIERGE BOOKING */}
      <section id="testdrive" className="content-section" style={{ background: "var(--bmw-black)" }}>
        <div className="content-header">
          <span className="section-overline">By Appointment Only</span>
          <h2 className="section-title">Schedule a Private VIP Consultation</h2>
          <p className="section-description">
            Experience the BMW i7 under tailored road conditions with a dedicated BMW Product Genius.
          </p>
        </div>

        <div style={{ maxWidth: "600px", margin: "0 auto", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "var(--radius-xl)", padding: "2.5rem" }}>
          {submittedBooking ? (
            <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Consultation Requested</h3>
              <p style={{ color: "var(--bmw-gray-300)", fontSize: "0.95rem" }}>
                Thank you, {bookingData.name || "valued guest"}. A BMW Flagship Concierge will contact you within 2 business hours to confirm your private experience.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "2px", color: "var(--bmw-gray-400)", marginBottom: "0.5rem" }}>
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Jonathan Sterling"
                  value={bookingData.name}
                  onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                  style={{ width: "100%", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--bmw-white)", outline: "none" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "2px", color: "var(--bmw-gray-400)", marginBottom: "0.5rem" }}>
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  placeholder="jonathan@domain.com"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                  style={{ width: "100%", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--bmw-white)", outline: "none" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "2px", color: "var(--bmw-gray-400)", marginBottom: "0.5rem" }}>
                  Preferred City / Dealership
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Beverly Hills, New York, London, Munich"
                  value={bookingData.city}
                  onChange={(e) => setBookingData({ ...bookingData, city: e.target.value })}
                  style={{ width: "100%", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--bmw-white)", outline: "none" }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "1rem", padding: "1rem" }}>
                <span>Confirm VIP Reservation</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 6. NEWSLETTER / EXCLUSIVE ACCESS */}
      <section className="newsletter-section">
        <span className="section-overline">Stay Ahead</span>
        <h2 className="section-title" style={{ fontSize: "2rem" }}>Join the BMW Privé Circle</h2>
        <p style={{ color: "var(--bmw-gray-400)", maxWidth: "500px", margin: "0 auto" }}>
          Receive embargoed reveals, confidential invitations to global motor showcases, and bespoke lifestyle previews.
        </p>

        <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert("Welcome to the BMW Privé Circle."); }}>
          <input
            type="email"
            placeholder="Enter your private email"
            className="newsletter-input"
            required
          />
          <button type="submit" className="btn-primary">
            <span>Subscribe</span>
          </button>
        </form>
      </section>

      {/* 7. LUXURY MULTI-COLUMN FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-name">BMW</div>
            <p className="footer-brand-desc">
              Bayerische Motoren Werke AG. Defining sheer driving pleasure, sustainable electric mobility, and handcrafted automotive luxury since 1916.
            </p>
          </div>

          <div>
            <h4 className="footer-column-title">Flagship Models</h4>
            <ul className="footer-links">
              <li><a href="#hero">BMW i7 eDrive50</a></li>
              <li><a href="#hero">BMW i7 xDrive60</a></li>
              <li><a href="#hero">BMW i7 M70 xDrive</a></li>
              <li><a href="#hero">BMW XM Label Red</a></li>
              <li><a href="#hero">BMW iX M60</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-column-title">Ownership & Technology</h4>
            <ul className="footer-links">
              <li><a href="#specs">BMW Charging Solutions</a></li>
              <li><a href="#technology">Operating System 8.5</a></li>
              <li><a href="#testdrive">BMW Financial Services</a></li>
              <li><a href="#specs">Maintenance Program</a></li>
              <li><a href="#testdrive">Certified Pre-Owned</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-column-title">Corporate & Sustainability</h4>
            <ul className="footer-links">
              <li><a href="#hero">Circular Economy 2030</a></li>
              <li><a href="#hero">Dingolfing Carbon Neutral Plant</a></li>
              <li><a href="#hero">Press & Media Assets</a></li>
              <li><a href="#hero">Investor Relations</a></li>
              <li><a href="#hero">Career Opportunities</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} BMW of North America, LLC. The BMW trademark and logo are registered trademarks. All rights reserved.
          </div>
          <div className="footer-social">
            <a href="https://instagram.com/bmw" target="_blank" rel="noreferrer" title="Instagram"></a>
            <a href="https://youtube.com/bmw" target="_blank" rel="noreferrer" title="YouTube"></a>
            <a href="https://x.com/bmw" target="_blank" rel="noreferrer" title="X">𝕏</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
