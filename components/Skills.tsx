"use client";

import { motion } from "framer-motion";

const skillsTop = ["React", "Next.js", "TypeScript", "Node.js", "Express", "Laravel", "Tailwind CSS", "Framer Motion", "React", "Next.js"];
const skillsBottom = ["Docker", "AWS", "Linux", "MySQL", "PostgreSQL", "Redis", "Cloudflare WAF", "Prisma ORM", "eBPF", "Docker", "AWS"];

export default function Skills() {
  return (
    <section className="container skills-section">
      <style>{`
        .skills-section {
          padding: 3rem 0 6rem 0;
          overflow: hidden;
        }

        @media (min-width: 640px) {
          .skills-section {
            padding: 4rem 0 8rem 0;
          }
        }

        .skills-section .section-title {
          padding: 0 1.25rem;
        }

        @media (min-width: 640px) {
          .skills-section .section-title {
            padding: 0 2rem;
          }
        }

        .marquee-wrapper {
          display: flex;
          overflow: hidden;
          user-select: none;
          gap: 1rem;
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }

        .marquee-content {
          flex-shrink: 0;
          display: flex;
          gap: 1rem;
          justify-content: space-around;
          min-width: 100%;
          animation: scroll 25s linear infinite;
        }

        @media (min-width: 640px) {
          .marquee-wrapper { gap: 1.5rem; }
          .marquee-content { gap: 1.5rem; animation-duration: 30s; }
        }

        .marquee-content.reverse {
          animation-direction: reverse;
        }

        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-100% - 1rem)); }
        }

        @media (min-width: 640px) {
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(calc(-100% - 1.5rem)); }
          }
        }

        .skill-badge {
          padding: 0.6rem 1.2rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--surface-border);
          border-radius: 100px;
          font-size: clamp(0.85rem, 2vw, 1.1rem);
          font-weight: 500;
          white-space: nowrap;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        @media (min-width: 640px) {
          .skill-badge {
            padding: 0.9rem 1.8rem;
            font-size: 1.1rem;
          }
        }

        .skill-badge:hover {
          background: rgba(0,240,255,0.1);
          color: var(--primary);
          border-color: var(--primary);
          box-shadow: 0 0 20px var(--primary-glow);
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Tech Stack & Tools</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div className="marquee-wrapper">
            <div className="marquee-content">
              {skillsTop.map((skill, i) => <div key={`t1-${i}`} className="skill-badge">{skill}</div>)}
            </div>
            <div className="marquee-content">
              {skillsTop.map((skill, i) => <div key={`t2-${i}`} className="skill-badge">{skill}</div>)}
            </div>
          </div>

          <div className="marquee-wrapper">
            <div className="marquee-content reverse">
              {skillsBottom.map((skill, i) => <div key={`b1-${i}`} className="skill-badge">{skill}</div>)}
            </div>
            <div className="marquee-content reverse">
              {skillsBottom.map((skill, i) => <div key={`b2-${i}`} className="skill-badge">{skill}</div>)}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
