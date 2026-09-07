"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import WhatsappIcon from "./icons/WhatsappIcon";
import Toast from "./ui/Toast";

export default function Contact() {
  const [showToast, setShowToast] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("qsaiwolf@gmail.com");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
    window.location.href = "mailto:qsaiwolf@gmail.com";
  };

  return (
    <section id="contact" className="container contact-section">
      <style>{`
        .contact-section {
          padding: 5rem 1.25rem;
          text-align: center;
          position: relative;
        }

        @media (min-width: 640px) {
          .contact-section {
            padding: 8rem 2rem;
          }
        }

        .contact-desc {
          max-width: 560px;
          margin: 0 auto 2.5rem auto;
          font-size: clamp(0.95rem, 2.5vw, 1.2rem);
          color: var(--text-muted);
        }

        .contact-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .contact-actions .btn-primary,
        .contact-actions .btn-secondary {
          flex: 1 1 160px;
          max-width: 220px;
        }

        @media (min-width: 480px) {
          .contact-actions .btn-primary,
          .contact-actions .btn-secondary {
            flex: 0 0 auto;
          }
        }

        .kbd-hint {
          margin-left: 0.5rem;
          padding: 0.15rem 0.4rem;
          background: var(--surface);
          border-radius: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
          border: 1px solid var(--surface-border);
        }
      `}</style>

      <Toast show={showToast} message="تم نسخ الإيميل بنجاح!" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Let&apos;s Connect</h2>
        <p className="contact-desc">
          I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions. Let&apos;s build something amazing together.
        </p>

        <div className="contact-actions">
          <a
            href="https://wa.me/970594543169"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <WhatsappIcon size={20} />
            WhatsApp
          </a>
          <button
            onClick={handleCopyEmail}
            className="btn-secondary"
            style={{ cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}
          >
            <Mail size={20} />
            Email Me
            <span className="kbd-hint">/</span>
          </button>
          <a
            href="https://github.com/qsaiwolf"
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={20} />
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
