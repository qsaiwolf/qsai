"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="container about-section">
      <style>{`
        .about-section {
          padding: 5rem 1.25rem;
        }

        @media (min-width: 640px) {
          .about-section {
            padding: 8rem 2rem;
          }
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (min-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
          }
        }

        .about-text p {
          font-size: clamp(0.95rem, 2.5vw, 1.1rem);
          margin-bottom: 1rem;
        }

        .about-card-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .about-icon {
          flex-shrink: 0;
          padding: 0.85rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .about-card-title {
          margin: 0;
          font-size: clamp(1rem, 3vw, 1.2rem);
        }

        .about-card-sub {
          margin: 0;
          font-size: 0.875rem;
          color: var(--text-muted);
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Full-Stack engineer and DevOps practitioner building production-grade SaaS platforms and cloud infrastructure. Proficient across the entire stack — React and Next.js on the frontend, Node.js, Express, and Laravel on the backend, with PostgreSQL, MySQL, and Redis for data persistence.
            </p>
            <p>
              On the infrastructure side: Docker-based CI/CD pipelines, AWS deployments, Cloudflare WAF, and Linux server hardening including Anti-DDoS tooling with eBPF and iptables. I design event-driven microservice architectures and type-safe data layers via Prisma ORM, delivering high-performance systems with clean, maintainable code.
            </p>
          </div>

          <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="about-card-item">
              <div className="about-icon" style={{ background: "rgba(0,240,255,0.1)", color: "var(--primary)" }}>
                <Code2 size={22} />
              </div>
              <div>
                <h4 className="about-card-title">Frontend Engineering</h4>
                <p className="about-card-sub">React, Next.js, Modern UI/UX</p>
              </div>
            </div>

            <div className="about-card-item">
              <div className="about-icon" style={{ background: "rgba(112,0,255,0.1)", color: "var(--secondary)" }}>
                <Server size={22} />
              </div>
              <div>
                <h4 className="about-card-title">Backend Architecture</h4>
                <p className="about-card-sub">Node.js, Express, Microservices</p>
              </div>
            </div>

            <div className="about-card-item">
              <div className="about-icon" style={{ background: "rgba(0,240,255,0.1)", color: "var(--primary)" }}>
                <Database size={22} />
              </div>
              <div>
                <h4 className="about-card-title">DevOps & Cloud</h4>
                <p className="about-card-sub">Docker, CI/CD, AWS, Linux</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
