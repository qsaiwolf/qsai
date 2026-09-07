"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="container projects-section">
      <style>{`
        .projects-section {
          padding: 5rem 1.25rem;
        }

        @media (min-width: 640px) {
          .projects-section {
            padding: 8rem 2rem;
          }
        }

        .project-title {
          font-size: clamp(1.1rem, 3.5vw, 1.4rem);
          margin-bottom: 0.75rem;
        }

        .project-demo-row {
          display: flex;
          gap: 1rem;
          border-top: 1px solid var(--surface-border);
          padding-top: 1.25rem;
          margin-top: auto;
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Selected Projects</h2>

        <div className="grid-layout">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass-panel"
              style={{ display: "flex", flexDirection: "column" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="project-title">{project.title}</h3>
              <p style={{ flex: 1, fontSize: "0.95rem" }}>{project.description}</p>

              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                {project.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="badge"
                    style={{ background: "rgba(112,0,255,0.1)", color: "var(--secondary)", borderColor: "rgba(112,0,255,0.2)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-demo-row">
                <a
                  href={project.demo}
                  className="btn-primary"
                  style={{ flex: 1, padding: "0.6rem" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
