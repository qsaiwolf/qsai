"use client";

import { motion } from "framer-motion";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const ossProjects = [
  {
    name: "anti-ddos-server-protection",
    description: "A comprehensive toolkit for server hardening and Anti-DDoS protection. Includes Cloudflare WAF rules, dynamic IP whitelisting, and eBPF/iptables filters tailored for game servers.",
    lang: "Shell",
    url: "https://github.com/qsaiwolf/anti-ddos-server-protection"
  },
  {
    name: "certbot-cloudflare-automation",
    description: "Automates Let's Encrypt SSL certificate issuance and renewal via the Cloudflare DNS API, simplifying certificate management for multiple domains.",
    lang: "Shell",
    url: "https://github.com/qsaiwolf/certbot-cloudflare-automation"
  },
  {
    name: "qsai (Personal Portfolio)",
    description: "The source code for this portfolio/CV site, built with TypeScript and modern web technologies.",
    lang: "TypeScript",
    url: "https://github.com/qsaiwolf/qsai"
  }
];

export default function OpenSource() {
  return (
    <section id="open-source" className="container" style={{ padding: "4rem 2rem 8rem 2rem" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Open Source</h2>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {ossProjects.map((oss, index) => (
            <motion.div 
              key={index} 
              className="glass-panel"
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem", borderLeft: "4px solid var(--primary)" }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 style={{ fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <GithubIcon />
                <a href={oss.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-main)", textDecoration: "none" }}>
                  {oss.name}
                </a>
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{oss.description}</p>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
                {oss.lang} · {oss.url.replace("https://", "")}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
