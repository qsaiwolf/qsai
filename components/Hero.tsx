"use client";

import { motion } from "framer-motion";
import { Terminal, Rocket, Globe, Phone } from "lucide-react";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

export default function Hero() {
  return (
    <section className="container" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "5rem" }}>
      <div style={{ maxWidth: "800px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <span className="badge">
              Available for new opportunities
            </span>
            <span style={{ fontSize: "1.2rem", color: "var(--text-muted)" }}>قصي الديب</span>
          </div>
          <h1 style={{ fontSize: "4rem", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
            Hi, I&apos;m Qsai Al-Deeb. <br />
            <span className="text-gradient">Full-Stack & DevOps</span> Architect.
          </h1>
          <p style={{ fontSize: "1.25rem", maxWidth: "650px", marginBottom: "2rem" }}>
            I build production-grade SaaS platforms and cloud infrastructure. Bridging the gap between scalable backends and beautiful user experiences.
          </p>
          
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            <a href="tel:+970594543169" className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
              <Phone size={16} /> +970 594 543 169
            </a>
            <a href="https://github.com/qsaiwolf" target="_blank" rel="noopener noreferrer" className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
              <GithubIcon /> github.com/qsaiwolf
            </a>
            <a href="https://qsai.vehosts.com" target="_blank" rel="noopener noreferrer" className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
              <Globe size={16} /> qsai.vehosts.com
            </a>
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              <Rocket size={18} /> View Projects
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
              <Terminal size={18} /> About Me
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
