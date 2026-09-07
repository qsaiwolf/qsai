"use client";

import { motion } from "framer-motion";
import { Rocket, Globe, Phone, FileDown } from "lucide-react";
import Image from "next/image";
import GithubIcon from "./icons/GithubIcon";

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Hero() {
  return (
    <section className="container hero-section">
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 5rem;
          padding-bottom: 3rem;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
          width: 100%;
        }

        /* On mobile: image comes second (after text) */
        .hero-image-col {
          order: 2;
        }
        .hero-content-col {
          order: 1;
        }

        @media (min-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
          /* On desktop: image comes first (left side) */
          .hero-image-col {
            order: 1;
          }
          .hero-content-col {
            order: 2;
          }
        }

        .hero-image-wrapper {
          position: relative;
          width: 100%;
          max-width: 280px;
          aspect-ratio: 1/1;
          margin: 0 auto;
          border-radius: 2rem;
          overflow: hidden;
          border: 1px solid var(--surface-border);
          box-shadow: 0 0 30px var(--primary-glow);
        }

        @media (min-width: 480px) {
          .hero-image-wrapper {
            max-width: 360px;
          }
        }

        @media (min-width: 768px) {
          .hero-image-wrapper {
            max-width: 450px;
          }
        }

        .hero-h1 {
          font-size: clamp(2rem, 7vw, 3.5rem);
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
          line-height: 1.15;
        }

        .hero-desc {
          font-size: clamp(0.95rem, 2.5vw, 1.15rem);
          max-width: 650px;
          margin-bottom: 2rem;
          color: var(--text-secondary);
        }

        .hero-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .hero-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.9rem;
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
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .hero-actions .btn-primary,
        .hero-actions .btn-secondary {
          flex: 1;
          min-width: 130px;
          max-width: 220px;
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
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }
      `}</style>

      <div className="hero-grid">

        {/* Profile Image */}
        <motion.div
          className="hero-image-col"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="hero-image-wrapper">
            <Image src="/images/profile.jpg" alt="Qsai Al-Deeb" fill style={{ objectFit: "cover" }} priority />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="hero-content-col"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="hero-badge-row">
            <span className="badge">Available for new opportunities</span>
            <span style={{ fontSize: "1rem", color: "var(--text-muted)", fontWeight: "bold" }}>قصي الديب</span>
          </div>

          <h1 className="hero-h1">
            Hi, I&apos;m Qsai Al-Deeb.{" "}
            <span className="text-gradient">Full-Stack & DevOps</span> Architect.
          </h1>

          <p className="hero-desc">
            I build production-grade SaaS platforms and cloud infrastructure. Bridging the gap between scalable backends and beautiful user experiences.
          </p>

          <div className="hero-links">
            <a href="tel:+970594543169" className="hero-link">
              <Phone size={15} /> +970 594 543 169
            </a>
            <a href="https://github.com/qsaiwolf" target="_blank" rel="noopener noreferrer" className="hero-link">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href="https://linkedin.com/in/qsaideeb" target="_blank" rel="noopener noreferrer" className="hero-link">
              <LinkedinIcon size={15} /> LinkedIn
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
            <a href="/cv.pdf" download className="btn-secondary" style={{ textDecoration: 'none' }}>
              <FileDown size={18} /> Download CV
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
