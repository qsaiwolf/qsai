"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="container experience-section">
      <style>{`
        .experience-section {
          padding: 5rem 1.25rem;
        }

        @media (min-width: 640px) {
          .experience-section {
            padding: 8rem 2rem;
          }
        }

        .experience-icon {
          padding: 0.85rem;
          background: rgba(0,240,255,0.1);
          border-radius: 12px;
          color: var(--primary);
          display: inline-flex;
          margin-bottom: 1.25rem;
        }

        .experience-title {
          font-size: clamp(1.15rem, 3.5vw, 1.5rem);
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">My Expertise</h2>

        <div className="grid-layout">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="experience-icon">
                {exp.icon}
              </div>
              <h3 className="experience-title">{exp.title}</h3>
              <p style={{ fontSize: "0.95rem" }}>{exp.description}</p>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
                {exp.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
