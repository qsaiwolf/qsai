"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);


export default function Contact() {
  return (
    <section id="contact" className="container" style={{ padding: "8rem 2rem", textAlign: "center" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Let's Connect</h2>
        <p style={{ maxWidth: "600px", margin: "0 auto 3rem auto", fontSize: "1.2rem" }}>
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. Let's build something amazing together.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button 
            onClick={() => {
              navigator.clipboard.writeText("qsaiwolf@gmail.com");
              alert("تم نسخ الإيميل بنجاح: qsaiwolf@gmail.com");
              window.location.href = "mailto:qsaiwolf@gmail.com";
            }} 
            className="btn-secondary" 
            style={{ padding: "1rem", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <Mail size={24} /> Email Me
          </button>
          <a href="https://github.com/qsaiwolf" className="btn-secondary" style={{ padding: "1rem" }} target="_blank" rel="noopener noreferrer">
            <GithubIcon /> GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
