"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const projects = [
  {
    title: "Welcome UX Design",
    description: "A highly interactive, visually stunning onboarding flow emphasizing modern user experience and conversion optimization.",
    tech: ["React", "Framer Motion", "Next.js"],
    github: "#",
    demo: "#"
  },
  {
    title: "VEHosts SaaS Dashboard",
    description: "A centralized cloud management dashboard enabling users to provision servers, manage domains, and monitor resources in real-time.",
    tech: ["Node.js", "Docker", "PostgreSQL", "React"],
    github: "#",
    demo: "https://qsai.vehosts.com"
  },
  {
    title: "Automated CI/CD Pipeline",
    description: "A generic, scalable GitHub Actions pipeline that automates testing, container building, and zero-downtime deployment to Kubernetes.",
    tech: ["GitHub Actions", "Docker", "Kubernetes"],
    github: "#",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="container" style={{ padding: "8rem 2rem" }}>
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
              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>{project.title}</h3>
              <p style={{ flex: 1 }}>{project.description}</p>
              
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="badge" style={{ background: "rgba(112,0,255,0.1)", color: "var(--secondary)", borderColor: "rgba(112,0,255,0.2)" }}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div style={{ display: "flex", gap: "1rem", borderTop: "1px solid var(--surface-border)", paddingTop: "1.5rem" }}>
                <a href={project.github} className="btn-secondary" style={{ flex: 1, padding: "0.5rem" }} target="_blank" rel="noopener noreferrer">
                  <GithubIcon /> Code
                </a>
                <a href={project.demo} className="btn-primary" style={{ flex: 1, padding: "0.5rem" }} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} /> Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
