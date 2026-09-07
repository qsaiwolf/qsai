"use client";

import { motion } from "framer-motion";
import GithubIcon from "./icons/GithubIcon";
import { ossProjects } from "@/lib/data";

export default function OpenSource() {
  return (
    <section id="open-source" className="container oss-section">
      <style>{`
        .oss-section {
          padding: 3rem 1.25rem 5rem 1.25rem;
        }

        @media (min-width: 640px) {
          .oss-section {
            padding: 4rem 2rem 8rem 2rem;
          }
        }

        .oss-card-title {
          font-size: clamp(1rem, 3vw, 1.2rem);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          word-break: break-word;
        }

        .oss-meta {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: 0.4rem;
          word-break: break-all;
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Open Source</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {ossProjects.map((oss, index) => (
            <motion.div
              key={index}
              className="glass-panel"
              style={{ display: "flex", flexDirection: "column", gap: "0.4rem", borderLeft: "4px solid var(--primary)" }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="oss-card-title">
                <GithubIcon />
                <a href={oss.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)", textDecoration: "none" }}>
                  {oss.name}
                </a>
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", margin: 0 }}>{oss.description}</p>
              <div className="oss-meta">
                {oss.lang} • {oss.url.replace("https://", "")}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
