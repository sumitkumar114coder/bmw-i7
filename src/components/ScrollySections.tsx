"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ScrollySectionsProps {
  onSectionInView?: (index: number) => void;
}

export default function ScrollySections({ onSectionInView }: ScrollySectionsProps) {
  return (
    <div className="scrolly-wrapper" style={{ position: "relative", zIndex: 2 }}>
      {/* 1. DESIGN SECTION */}
      <section
        id="design"
        className="cinematic-section"
        onMouseEnter={() => onSectionInView?.(1)}
      >
        <div className="cinematic-bg">
          <Image
            src="/images/bmw_design.jpg"
            alt="BMW i7 Monolithic Design"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="cinematic-gradient-overlay left" />

        <div className="cinematic-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-overline">Aesthetics & Form</span>
            <h2 className="section-title">
              Crafted to command attention.
            </h2>
            <p className="section-description">
              A striking presence sculpted with monolithic confidence. The illuminated kidney grille
              and crystal glass headlights set an unmistakable aura from the very first glance. Every contour
              is tuned for sublime aerodynamic silence.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">0.24</span>
                <span className="stat-label">Drag Coefficient (Cd)</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5,391</span>
                <span className="stat-label">Length (mm)</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">SWAROVSKI</span>
                <span className="stat-label">Crystal Headlights</span>
              </div>
            </div>

            <div style={{ marginTop: "2.5rem", display: "flex", gap: "1rem" }}>
              <a href="#cta" className="btn-primary">
                <span>Explore Design</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PERFORMANCE SECTION */}
      <section
        id="performance"
        className="cinematic-section"
        onMouseEnter={() => onSectionInView?.(2)}
      >
        <div className="cinematic-bg">
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src="/videos/bmw_performance.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="cinematic-gradient-overlay right" />

        <div className="cinematic-content right">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-overline" style={{ color: "var(--bmw-m-red)" }}>
              Electric M Dynamics
            </span>
            <h2 className="section-title">
              Power without compromise.
            </h2>
            <p className="section-description">
              Fifth-generation BMW eDrive technology pairs with intelligent all-wheel drive to unleash
              immediate, whisper-quiet velocity. Instantaneous torque launches you into the horizon with
              regal stability and pure racetrack pedigree.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number" style={{ background: "linear-gradient(135deg, #e60023, #ff4d6d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  536
                </span>
                <span className="stat-label">Horsepower</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" style={{ background: "linear-gradient(135deg, #e60023, #ff4d6d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  4.5s
                </span>
                <span className="stat-label">0–60 MPH</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" style={{ background: "linear-gradient(135deg, #e60023, #ff4d6d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  745 Nm
                </span>
                <span className="stat-label">Torque</span>
              </div>
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <a href="#cta" className="btn-m">
                <span>Experience Velocity</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TECHNOLOGY SECTION */}
      <section
        id="technology"
        className="cinematic-section"
        onMouseEnter={() => onSectionInView?.(3)}
      >
        <div className="cinematic-bg">
          <Image
            src="/images/bmw_technology.jpg"
            alt="BMW iDrive Cockpit"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="cinematic-gradient-overlay left" />

        <div className="cinematic-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-overline">BMW Operating System 8.5</span>
            <h2 className="section-title">
              Intelligence, engineered.
            </h2>
            <p className="section-description">
              The BMW Curved Display curves seamlessly toward the driver. Beneath it spans the BMW
              Interaction Bar—a faceted, crystalline light surface with tactile haptic controls that
              pulses with your driving mode, incoming calls, and climate adjustments.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">14.9″</span>
                <span className="stat-label">Control Display</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5G</span>
                <span className="stat-label">eSIM Connectivity</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">LEVEL 3</span>
                <span className="stat-label">Autonomy Ready</span>
              </div>
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <a href="#cta" className="btn-primary">
                <span>Discover iDrive</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. INTERIOR SECTION */}
      <section
        id="interior"
        className="cinematic-section"
        onMouseEnter={() => onSectionInView?.(4)}
      >
        <div className="cinematic-bg">
          <Image
            src="/images/bmw_interior.jpg"
            alt="BMW Executive Lounge"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="cinematic-gradient-overlay right" />

        <div className="cinematic-content right">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-overline">Executive Sanctuary</span>
            <h2 className="section-title">
              A space designed around you.
            </h2>
            <p className="section-description">
              Recline in quilted BMW Individual Merino leather with cashmere wool trims. At the touch
              of the rear door touchscreens, sunblinds glide shut, ambient lighting dims, and the
              revolutionary 31.3-inch BMW Theatre Screen drops from the ceiling with Bowers & Wilkins 4D Diamond Surround Sound.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">31.3″</span>
                <span className="stat-label">8K Theatre Display</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">36</span>
                <span className="stat-label">B&W 4D Speakers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">42.5°</span>
                <span className="stat-label">Executive Recline</span>
              </div>
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <a href="#cta" className="btn-primary">
                <span>Step Inside</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. SPECS SECTION */}
      <section id="specs" className="specs-section">
        <div className="specs-header">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-overline">Unrivaled Specifications</span>
            <h2 className="section-title" style={{ fontSize: "var(--font-size-display)" }}>
              The Anatomy of Perfection
            </h2>
            <p className="section-description" style={{ maxWidth: "650px", margin: "0 auto" }}>
              Engineered with extreme precision in Dingolfing, Germany. Delivering class-leading range,
              rapid charging speeds, and benchmark-setting aerodynamic poise.
            </p>
          </motion.div>
        </div>

        <div className="specs-grid">
          {[
            {
              icon: "⚡",
              title: "Electric Range",
              value: "318",
              unit: "Miles (EPA Est.)",
            },
            {
              icon: "⏱️",
              title: "0–60 MPH",
              value: "4.5",
              unit: "Seconds",
            },
            {
              icon: "🔋",
              title: "Battery Capacity",
              value: "105.7",
              unit: "kWh Gross / 101.7 Net",
            },
            {
              icon: "🔌",
              title: "DC Fast Charging",
              value: "10–80%",
              unit: "In ~34 mins (195 kW)",
            },
            {
              icon: "🏎️",
              title: "Dual Motor AWD",
              value: "536",
              unit: "Total Horsepower",
            },
            {
              icon: "🔊",
              title: "Acoustic Excellence",
              value: "1,965",
              unit: "Watts Bowers & Wilkins",
            },
          ].map((spec, index) => (
            <motion.div
              key={spec.title}
              className="spec-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="spec-icon">{spec.icon}</div>
              <div className="spec-card-title">{spec.title}</div>
              <div className="spec-card-value">{spec.value}</div>
              <div className="spec-card-unit">{spec.unit}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. FINAL CTA SECTION: "This is BMW" */}
      <section id="cta" className="cta-section">
        <div className="cta-bg">
          <Image
            src="/images/bmw_final_cta.jpg"
            alt="BMW i7 on Coastal Highway"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="cta-overlay" />

        <div className="cta-content">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-overline">The Flagship Has Arrived</span>
            <h2 className="cta-title">This is BMW.</h2>
            <p className="cta-subtitle">
              Pioneering electrified luxury. Reserve your private bespoke consultation or configure
              your individualized BMW i7 today.
            </p>

            <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="#configurator" className="btn-primary" style={{ padding: "1.2rem 3rem" }}>
                <span>Configure Your i7</span>
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ position: "relative", zIndex: 1 }}>
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#testdrive" className="btn-secondary" style={{ padding: "1.2rem 3rem" }}>
                Request VIP Test Drive
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
