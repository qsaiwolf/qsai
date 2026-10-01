"use client";

import { ArrowUp, FileDown, Mail, Phone, Globe, ExternalLink, Heart } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import WhatsappIcon from "./icons/WhatsappIcon";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Open Source", href: "/#open-source" },
    { name: "Contact", href: "/#contact" },
    { name: "Live CV", href: "/cv" },
  ];

  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          position: relative;
          background: linear-gradient(180deg, rgba(9, 10, 15, 0.4) 0%, rgba(13, 15, 24, 0.95) 100%);
          border-top: 1px solid var(--surface-border);
          padding: 3.5rem 1.25rem max(2.5rem, env(safe-area-inset-bottom, 2.5rem)) 1.25rem;
          color: var(--text-secondary);
          overflow: hidden;
        }

        .footer-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          max-width: 600px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent);
          opacity: 0.7;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1.2fr;
            gap: 3rem;
          }
        }

        /* Brand Column */
        .footer-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .footer-brand {
            align-items: flex-start;
            text-align: left;
          }
        }

        .footer-logo {
          font-family: var(--font-inter), sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.04em;
        }

        .footer-logo span {
          color: var(--primary);
        }

        .footer-tagline {
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 380px;
          margin: 0;
        }

        .footer-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.25);
          color: #4ade80;
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px #22c55e;
          animation: pulse-dot 2s infinite ease-in-out;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }

        /* Navigation Column */
        .footer-section-title {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
          text-align: center;
        }

        @media (min-width: 768px) {
          .footer-section-title {
            text-align: left;
          }
        }

        .footer-nav {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem 1rem;
          max-width: 320px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .footer-nav {
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
          }
        }

        .footer-nav-link {
          color: var(--text-secondary);
          font-size: 0.92rem;
          padding: 0.4rem 0.6rem;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          min-height: 42px;
          touch-action: manipulation;
        }

        @media (min-width: 768px) {
          .footer-nav-link {
            justify-content: flex-start;
            padding: 0.2rem 0;
            background: transparent;
            min-height: auto;
          }
        }

        .footer-nav-link:hover,
        .footer-nav-link:active {
          color: var(--primary);
          background: var(--surface-hover);
          border-color: var(--surface-border);
          transform: translateY(-1px);
        }

        /* Connect / Actions Column */
        .footer-connect {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        @media (min-width: 768px) {
          .footer-connect {
            align-items: flex-start;
          }
        }

        .footer-social-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .social-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: var(--surface);
          border: 1px solid var(--surface-border);
          color: var(--text-primary);
          transition: var(--transition);
          touch-action: manipulation;
        }

        .social-pill:hover,
        .social-pill:active {
          background: var(--surface-hover);
          color: var(--primary);
          border-color: rgba(0, 240, 255, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 240, 255, 0.15);
        }

        .footer-cv-box {
          display: flex;
          gap: 0.75rem;
          width: 100%;
          max-width: 320px;
          flex-direction: column;
        }

        @media (min-width: 480px) {
          .footer-cv-box {
            flex-direction: row;
          }
        }

        .footer-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.65rem 1rem;
          border-radius: 8px;
          transition: var(--transition);
          min-height: 44px;
          touch-action: manipulation;
          text-decoration: none;
        }

        .footer-btn-cv {
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(112, 0, 255, 0.15));
          border: 1px solid rgba(0, 240, 255, 0.3);
          color: var(--text-primary);
        }

        .footer-btn-cv:hover,
        .footer-btn-cv:active {
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.25), rgba(112, 0, 255, 0.25));
          border-color: var(--primary);
          color: #fff;
          transform: translateY(-2px);
        }

        /* Bottom Row */
        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid var(--surface-border);
          display: flex;
          flex-direction: column-reverse;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            text-align: left;
          }
        }

        .footer-copy {
          margin: 0;
          line-height: 1.5;
        }

        .back-to-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--surface);
          border: 1px solid var(--surface-border);
          color: var(--text-primary);
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          min-height: 42px;
          touch-action: manipulation;
        }

        .back-to-top-btn:hover,
        .back-to-top-btn:active {
          background: var(--surface-hover);
          color: var(--primary);
          border-color: var(--primary);
          transform: translateY(-2px);
        }
      `}</style>

      <div className="footer-glow" />

      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand & Bio */}
          <div className="footer-brand">
            <div className="footer-logo">
              Qsai<span>.</span>
            </div>
            <p className="footer-tagline">
              Full-Stack Developer &amp; DevOps Engineer with a focus on high-reliability architectures, modern web apps, and automated infrastructure.
            </p>
            <div className="footer-status">
              <span className="status-dot" />
              <span>Available for new projects · Palestine</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="footer-section-title">Navigation</div>
            <div className="footer-nav">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="footer-nav-link">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & CV */}
          <div className="footer-connect">
            <div className="footer-section-title">Connect &amp; Resume</div>
            
            <div className="footer-social-row">
              <a
                href="https://wa.me/970594543169"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Chat on WhatsApp"
              >
                <WhatsappIcon size={20} />
              </a>
              <a
                href="https://github.com/qsaiwolf"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="mailto:qsaiwolf@gmail.com"
                className="social-pill"
                aria-label="Send email"
              >
                <Mail size={20} />
              </a>
              <a
                href="tel:+970594543169"
                className="social-pill"
                aria-label="Call phone"
              >
                <Phone size={19} />
              </a>
              <a
                href="https://qsai.vehosts.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Personal Portfolio"
              >
                <Globe size={20} />
              </a>
            </div>

            <div className="footer-cv-box">
              <a href="/cv.pdf" download className="footer-btn footer-btn-cv">
                <FileDown size={16} /> Download CV (PDF)
              </a>
              <a href="/cv" className="footer-btn" style={{ background: "var(--surface)", border: "1px solid var(--surface-border)", color: "var(--text-primary)" }}>
                <ExternalLink size={15} /> View Online
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Qsai Al-Deeb. Built with Next.js, TypeScript &amp; Pure Craft.
          </p>
          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top of page">
            <ArrowUp size={16} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
