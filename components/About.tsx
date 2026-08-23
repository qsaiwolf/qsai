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
            <p style={{ fontSize: "1.1rem" }}>
              I am a passionate software engineer with a deep focus on building scalable SaaS platforms and robust cloud infrastructure. My programming journey started early on with simple game scripting (like AMX Mod X), which ignited a lifelong passion for logic, automation, and system optimization.
            </p>
            <p style={{ fontSize: "1.1rem" }}>
              Today, my focus is on enterprise-grade solutions. Whether I'm architecting a Node.js microservice, deploying a Kubernetes cluster, or crafting a seamless React interface, my goal remains the same: delivering exceptional, high-performance software.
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
