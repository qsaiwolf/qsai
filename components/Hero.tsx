"use client";

import { motion } from "framer-motion";
import { Rocket, Globe, Phone, FileDown } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import WhatsappIcon from "./icons/WhatsappIcon";

export default function Hero() {
  return (
    <section className="container hero-section">
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 5rem;
          padding-bottom: 3rem;
        }

        .hero-content-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-h1 {
          font-size: clamp(2.5rem, 8vw, 4.5rem);
          letter-spacing: -0.02em;
          margin-bottom: 1.25rem;
          line-height: 1.15;
        }

        .hero-desc {
          font-size: clamp(1rem, 2.5vw, 1.25rem);
          max-width: 650px;
          margin: 0 auto 2rem auto;
          color: var(--text-secondary);
        }

        .hero-links {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 2.5rem;
        }

        .hero-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
          transition: var(--transition);
          min-height: 44px;
          padding: 0.25rem 0;
        }
        .hero-link:hover {
          color: var(--primary);
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-actions .btn-primary,
        .hero-actions .btn-secondary {
          flex: 1;
          min-width: 150px;
          max-width: 250px;
        }

        @media (min-width: 480px) {
          .hero-actions .btn-primary,
          .hero-actions .btn-secondary {
            flex: 0 0 auto;
          }
        }

        .hero-badge-row {
          display: flex;
          gap: 0.75rem;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }
      `}</style>

      <motion.div
        className="hero-content-col"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="hero-badge-row">
          <span className="badge">Available for new opportunities</span>
          <span style={{ fontSize: "1.1rem", color: "var(--text-muted)", fontWeight: "bold" }}>قصي الديب</span>
        </div>

        <h1 className="hero-h1">
          Hi, I&apos;m Qsai Al-Deeb.<br/>
          <span className="text-gradient">Full-Stack & DevOps</span> Architect.
        </h1>

        <p className="hero-desc">
          I build production-grade SaaS platforms and cloud infrastructure. Bridging the gap between scalable backends and beautiful user experiences.
        </p>

        <div className="hero-links">
          <a href="https://wa.me/970594543169" target="_blank" rel="noopener noreferrer" className="hero-link">
            <WhatsappIcon size={16} /> WhatsApp
          </a>
          <a href="tel:+970594543169" className="hero-link">
            <Phone size={15} /> +970 594 543 169
          </a>
          <a href="https://github.com/qsaiwolf" target="_blank" rel="noopener noreferrer" className="hero-link">
            <GithubIcon size={15} /> GitHub
          </a>
          <a href="https://qsai.vehosts.com" target="_blank" rel="noopener noreferrer" className="hero-link">
            <Globe size={15} /> Portfolio
          </a>
        </div>

        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Rocket size={18} /> View Projects
          </button>
          <a href="/cv.pdf" download="Qsai_Al-Deeb_CV.pdf" className="btn-secondary" style={{ textDecoration: 'none' }}>
            <FileDown size={18} /> Download CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}
