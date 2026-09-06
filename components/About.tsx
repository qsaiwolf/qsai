"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="container" style={{ padding: "8rem 2rem" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
              Full-Stack engineer and DevOps practitioner building production-grade SaaS platforms and cloud infrastructure. Proficient across the entire stack — React and Next.js on the frontend, Node.js, Express, and Laravel on the backend, with PostgreSQL, MySQL, and Redis for data persistence.
            </p>
            <p style={{ fontSize: "1.1rem" }}>
              On the infrastructure side: Docker-based CI/CD pipelines, AWS deployments, Cloudflare WAF, and Linux server hardening including Anti-DDoS tooling with eBPF and iptables. I design event-driven microservice architectures and type-safe data layers via Prisma ORM, delivering high-performance systems with clean, maintainable code.
            </p>
          </div>
          
          <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ padding: "1rem", background: "rgba(0,240,255,0.1)", borderRadius: "12px", color: "var(--primary)" }}>
                <Code2 size={24} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: "1.2rem" }}>Frontend Engineering</h4>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>React, Next.js, Modern UI/UX</p>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ padding: "1rem", background: "rgba(112,0,255,0.1)", borderRadius: "12px", color: "var(--secondary)" }}>
                <Server size={24} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: "1.2rem" }}>Backend Architecture</h4>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>Node.js, Express, Microservices</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ padding: "1rem", background: "rgba(0,240,255,0.1)", borderRadius: "12px", color: "var(--primary)" }}>
                <Database size={24} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: "1.2rem" }}>DevOps & Cloud</h4>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>Docker, CI/CD, AWS, Linux</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
