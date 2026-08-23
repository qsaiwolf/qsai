"use client";

import { motion } from "framer-motion";
import { GitMerge, Layout, Workflow } from "lucide-react";

const experiences = [
  {
    title: "DevOps & Infrastructure",
    icon: <GitMerge size={24} />,
    description: "Designing self-healing, scalable CI/CD pipelines. Managing containerized environments via Kubernetes and Docker. Ensuring zero-downtime deployments and high availability.",
    skills: ["Docker", "Kubernetes", "GitHub Actions", "AWS", "Linux"]
  },
  {
    title: "Full-Stack Development",
    icon: <Layout size={24} />,
    description: "Architecting modular, highly responsive SaaS platforms. Utilizing SSR with Next.js for SEO and performance, backed by robust Node.js APIs.",
    skills: ["Node.js", "Laravel", "React", "Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    title: "System Architecture",
    icon: <Workflow size={24} />,
    description: "Structuring microservices and event-driven architectures to handle complex business logic while maintaining clean, testable codebases.",
    skills: ["Microservices", "System Design", "Redis", "REST APIs", "GraphQL"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="container" style={{ padding: "8rem 2rem" }}>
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
              <div style={{ padding: "1rem", background: "rgba(0,240,255,0.1)", borderRadius: "12px", color: "var(--primary)", display: "inline-block", marginBottom: "1.5rem" }}>
                {exp.icon}
              </div>
              <h3 style={{ fontSize: "1.5rem" }}>{exp.title}</h3>
              <p>{exp.description}</p>
              
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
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
