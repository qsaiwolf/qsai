"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer, ExternalLink, Mail, Phone, Globe } from "lucide-react";

export default function CVPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="cv-page-wrapper">
      <style>{`
        .cv-page-wrapper {
          min-height: 100vh;
          background: #090a0f;
          color: #f8fafc;
          padding: 1.5rem 1rem 3rem 1rem;
          font-family: var(--font-outfit), sans-serif;
        }

        .cv-topbar {
          max-width: 840px;
          margin: 0 auto 1.5rem auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          backdrop-filter: blur(12px);
        }

        .cv-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-primary);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .cv-back-link:hover {
          color: var(--primary);
        }

        .cv-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .cv-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.9rem;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          text-decoration: none;
          min-height: 40px;
        }

        .cv-btn-primary {
          background: linear-gradient(135deg, var(--primary), #00a2ff);
          color: #000;
          border: none;
          box-shadow: 0 0 15px var(--primary-glow);
        }

        .cv-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 0 22px var(--primary-glow);
        }

        .cv-btn-secondary {
          background: var(--surface);
          border: 1px solid var(--surface-border);
          color: var(--text-primary);
        }

        .cv-btn-secondary:hover {
          background: var(--surface-hover);
          border-color: rgba(255, 255, 255, 0.2);
        }

        /* CV Sheet */
        .cv-paper {
          max-width: 840px;
          margin: 0 auto;
          background: #ffffff;
          color: #0f172a;
          padding: clamp(1.5rem, 5vw, 2.5rem);
          border-radius: 14px;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          line-height: 1.5;
        }

        .cv-name {
          font-size: clamp(1.8rem, 4vw, 2.3rem);
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.03em;
          margin-bottom: 0.2rem;
        }

        .cv-headline {
          font-size: 1.05rem;
          font-weight: 500;
          color: #475569;
          margin-bottom: 0.75rem;
        }

        .cv-contacts {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.25rem;
          font-size: 0.9rem;
          color: #334155;
        }

        .cv-contact-link {
          color: #0284c7;
          text-decoration: none;
          font-weight: 500;
        }

        .cv-divider {
          height: 2px;
          background: #0f172a;
          margin: 1rem 0 1.25rem 0;
        }

        .cv-section {
          margin-bottom: 1.25rem;
        }

        .cv-section:last-child {
          margin-bottom: 0;
        }

        .cv-sec-title {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .cv-profile-text {
          color: #334155;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0;
        }

        /* Skills table */
        .cv-skills-grid {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .cv-skill-row {
          display: flex;
          flex-direction: column;
          padding-bottom: 0.35rem;
          border-bottom: 1px solid #f1f5f9;
        }

        @media (min-width: 520px) {
          .cv-skill-row {
            flex-direction: row;
            align-items: baseline;
          }
        }

        .cv-skill-cat {
          width: 130px;
          font-weight: 700;
          color: #0f172a;
          font-size: 0.92rem;
          flex-shrink: 0;
        }

        .cv-skill-items {
          color: #334155;
          font-size: 0.92rem;
        }

        /* Projects & Open Source */
        .cv-entries {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .cv-entry-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0.25rem;
          margin-bottom: 0.2rem;
        }

        .cv-entry-title {
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
        }

        .cv-entry-tech {
          font-size: 0.82rem;
          color: #64748b;
          font-weight: 600;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        .cv-entry-desc {
          color: #334155;
          font-size: 0.92rem;
          line-height: 1.5;
          margin: 0;
        }

        /* Print styles */
        @media print {
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          .cv-page-wrapper {
            background: #ffffff !important;
            padding: 0 !important;
          }
          .cv-topbar {
            display: none !important;
          }
          .cv-paper {
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            max-width: 100% !important;
          }
          @page {
            size: A4 portrait;
            margin: 12mm 15mm;
          }
        }
      `}</style>

      {/* Top action bar */}
      <div className="cv-topbar">
        <Link href="/" className="cv-back-link">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
        <div className="cv-actions">
          <button onClick={handlePrint} className="cv-btn cv-btn-secondary" aria-label="Print CV">
            <Printer size={15} /> Print / Save PDF
          </button>
          <a href="/cv.pdf" download className="cv-btn cv-btn-primary" aria-label="Download CV PDF">
            <Download size={15} /> Download PDF
          </a>
        </div>
      </div>

      {/* Curriculum Vitae Paper */}
      <div className="cv-paper">
        <header>
          <h1 className="cv-name">Qsai Al-Deeb</h1>
          <div className="cv-headline">Full-Stack Developer &amp; DevOps Engineer &middot; Palestine</div>
          
          <div className="cv-contacts">
            <span><strong>Phone:</strong> +970 594 543 169</span>
            <span>
              <strong>Email:</strong>{" "}
              <a href="mailto:qsaiwolf@gmail.com" className="cv-contact-link">qsaiwolf@gmail.com</a>
            </span>
            <span>
              <strong>GitHub:</strong>{" "}
              <a href="https://github.com/qsaiwolf" target="_blank" rel="noopener noreferrer" className="cv-contact-link">
                github.com/qsaiwolf
              </a>
            </span>
            <span>
              <strong>Portfolio:</strong>{" "}
              <a href="https://qsai.vehosts.com" target="_blank" rel="noopener noreferrer" className="cv-contact-link">
                qsai.vehosts.com
              </a>
            </span>
          </div>

          <div className="cv-divider" />
        </header>

        {/* Profile */}
        <section className="cv-section">
          <h2 className="cv-sec-title">PROFILE</h2>
          <p className="cv-profile-text">
            Full-Stack Developer and DevOps Engineer with experience across the complete development lifecycle &mdash; from frontend and backend architecture to databases, deployment, server administration, security, and performance optimization.
          </p>
        </section>

        {/* Skills */}
        <section className="cv-section">
          <h2 className="cv-sec-title">SKILLS</h2>
          <div className="cv-skills-grid">
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Frontend</span>
              <span className="cv-skill-items">React, Next.js, TypeScript, JavaScript, Tailwind CSS</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Mobile</span>
              <span className="cv-skill-items">Flutter</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Backend</span>
              <span className="cv-skill-items">Node.js, Express.js, Laravel, PHP, GraphQL, REST APIs</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Databases</span>
              <span className="cv-skill-items">MySQL, PostgreSQL, Redis, Prisma ORM</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">DevOps &amp; Cloud</span>
              <span className="cv-skill-items">Docker, GitHub Actions, AWS, DigitalOcean, Linux, CI/CD</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Security</span>
              <span className="cv-skill-items">Cloudflare WAF, SSL/Certbot, eBPF, iptables, Anti-DDoS</span>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="cv-section">
          <h2 className="cv-sec-title">PROJECTS</h2>
          <div className="cv-entries">
            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Al-Deeb Family Platform</span>
                <span className="cv-entry-tech">Node.js, React, Prisma, MySQL</span>
              </div>
              <p className="cv-entry-desc">
                Comprehensive family-management platform with a full backend API and modern React frontend.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Palestine Store</span>
                <span className="cv-entry-tech">Node.js, React, Express, Prisma, Tailwind CSS</span>
              </div>
              <p className="cv-entry-desc">
                Advanced e-commerce platform with admin panel, shopping cart, order management, and mobile-first design.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Masaea Booking System</span>
                <span className="cv-entry-tech">Node.js, Express, EJS, MySQL</span>
              </div>
              <p className="cv-entry-desc">
                Booking platform with interactive calendar, real-time updates via Server-Sent Events, and admin dashboard.
              </p>
            </div>
          </div>
        </section>

        {/* Open Source */}
        <section className="cv-section">
          <h2 className="cv-sec-title">OPEN SOURCE &amp; TOOLS</h2>
          <div className="cv-entries">
            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Anti-DDoS Server Protection</span>
                <span className="cv-entry-tech">eBPF, iptables, Cloudflare WAF</span>
              </div>
              <p className="cv-entry-desc">
                Server-hardening toolkit with Cloudflare WAF rules, dynamic IP whitelisting, and eBPF/iptables filtering for high-load game servers.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Certbot Cloudflare Automation</span>
                <span className="cv-entry-tech">Bash, DNS API, SSL/TLS</span>
              </div>
              <p className="cv-entry-desc">
                Automated SSL certificate issuance and renewal system via the Cloudflare DNS API with zero downtime.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Qsai Personal Portfolio</span>
                <span className="cv-entry-tech">Next.js, React, TypeScript</span>
              </div>
              <p className="cv-entry-desc">
                Personal portfolio and interactive CV platform built with modern TypeScript, dark mode aesthetics, and micro-interactions.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
