"use client";

import { motion } from "framer-motion";
import { Terminal, Rocket } from "lucide-react";

export default function Hero() {
  return (
    <section className="container" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "5rem" }}>
      <div style={{ maxWidth: "800px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge" style={{ marginBottom: "1.5rem" }}>
            Available for new opportunities
          </span>
          <h1 style={{ fontSize: "4rem", letterSpacing: "-0.02em", marginBottom: "1rem" }}>
            Hi, I'm Qsai. <br />
            <span className="text-gradient">Full-Stack & DevOps</span> Engineer.
          </h1>
          <p style={{ fontSize: "1.25rem", maxWidth: "600px", marginBottom: "2.5rem" }}>
            I build scalable, modern SaaS applications and robust cloud infrastructure. Bridging the gap between beautiful user experiences and high-performance backends.
          </p>
          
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
