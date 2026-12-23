"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";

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
          max-width: 860px;
          margin: 0 auto 1.25rem auto;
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
          padding: 0.5rem 0.95rem;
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

        /* Paper Container */
        .cv-paper {
          max-width: 860px;
          margin: 0 auto;
          background: #ffffff;
          color: #1e293b;
          padding: clamp(1.25rem, 4vw, 2.25rem);
          border-radius: 12px;
          box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
          font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
          line-height: 1.45;
          font-size: 0.88rem;
        }

        .cv-paper a {
          color: #1d4ed8;
          text-decoration: none;
        }

        .cv-paper a:hover {
          text-decoration: underline;
        }

        .cv-paper code {
          font-family: "Cascadia Code", Consolas, ui-monospace, Menlo, monospace;
          font-size: 0.88em;
          background: #f1f5f9;
          padding: 1px 4px;
          border-radius: 3px;
          color: #0f172a;
        }

        .cv-header {
          border-bottom: 2px solid #0f172a;
          padding-bottom: 0.75rem;
          margin-bottom: 1rem;
        }

        .cv-header-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 0.65rem;
          margin-bottom: 0.45rem;
        }

        .cv-name {
          font-size: clamp(1.8rem, 4vw, 2.25rem);
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.025em;
          line-height: 1.05;
          margin: 0;
        }

        .cv-headline {
          font-size: 1rem;
          font-weight: 600;
          color: #1d4ed8;
          margin-top: 0.15rem;
        }

        .cv-location-badge {
          font-size: 0.78rem;
          font-weight: 600;
          color: #334155;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          padding: 0.25rem 0.65rem;
          border-radius: 4px;
          white-space: nowrap;
        }

        .cv-contacts {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem 1.15rem;
          font-size: 0.82rem;
          color: #334155;
        }

        .cv-contacts strong {
          color: #0f172a;
        }

        .cv-section {
          margin-bottom: 1.15rem;
        }

        .cv-section:last-child {
          margin-bottom: 0;
        }

        .cv-sec-title {
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #0f172a;
          text-transform: uppercase;
          border-bottom: 1px solid #cbd5e1;
          padding-bottom: 0.22rem;
          margin: 0 0 0.55rem 0;
        }

        .cv-summary {
          color: #334155;
          font-size: 0.88rem;
          line-height: 1.5;
          margin: 0;
        }

        .cv-metrics {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.5rem;
          margin-top: 0.7rem;
        }

        @media (min-width: 600px) {
          .cv-metrics {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .cv-metric-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-left: 3px solid #1d4ed8;
          padding: 0.45rem 0.65rem;
        }

        .cv-metric-val {
          font-size: 1rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.15;
        }

        .cv-metric-lbl {
          font-size: 0.7rem;
          color: #64748b;
          margin-top: 1px;
        }

        .cv-skills-grid {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .cv-skill-row {
          display: flex;
          flex-direction: column;
          padding: 0.22rem 0;
          border-bottom: 1px solid #f1f5f9;
        }

        .cv-skill-row:last-child {
          border-bottom: none;
        }

        @media (min-width: 560px) {
          .cv-skill-row {
            flex-direction: row;
            align-items: baseline;
          }
        }

        .cv-skill-cat {
          width: 145px;
          font-weight: 700;
          color: #0f172a;
          font-size: 0.82rem;
          flex-shrink: 0;
        }

        .cv-skill-items {
          color: #334155;
          font-size: 0.82rem;
          line-height: 1.4;
        }

        .cv-exp-entry {
          margin-bottom: 0.7rem;
        }

        .cv-exp-entry:last-child {
          margin-bottom: 0;
        }

        .cv-entry-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0.25rem 0.75rem;
          margin-bottom: 0.15rem;
        }

        .cv-entry-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: #0f172a;
        }

        .cv-org {
          color: #1d4ed8;
          font-weight: 600;
        }

        .cv-entry-meta {
          font-size: 0.75rem;
          color: #64748b;
          font-weight: 600;
          font-family: "Cascadia Code", Consolas, ui-monospace, Menlo, monospace;
          white-space: nowrap;
        }

        .cv-tech-line {
          font-size: 0.74rem;
          color: #64748b;
          font-family: "Cascadia Code", Consolas, ui-monospace, Menlo, monospace;
          margin-bottom: 0.3rem;
        }

        .cv-value-line {
          font-size: 0.79rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0.1rem 0 0.25rem 0;
          line-height: 1.32;
        }

        .cv-value-line strong {
          color: #1d4ed8;
        }

        .cv-compact-card .cv-value-line {
          font-size: 0.74rem;
          color: #1d4ed8;
          margin: 0.15rem 0 0.2rem 0;
        }

        .cv-tag-pill {
          display: inline-block;
          font-size: 0.62rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #1d4ed8;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 3px;
          padding: 1px 5px;
          margin-left: 6px;
          vertical-align: middle;
        }

        .cv-bullets {
          margin: 0.2rem 0 0 1.15rem;
          padding: 0;
        }

        .cv-bullets li {
          font-size: 0.83rem;
          color: #334155;
          line-height: 1.42;
          margin-bottom: 0.2rem;
        }

        .cv-bullets li strong {
          color: #0f172a;
        }

        .cv-project-block {
          padding: 0.65rem 0.85rem;
          border: 1px solid #e2e8f0;
          border-left: 3px solid #0f172a;
          background: #ffffff;
          margin-bottom: 0.65rem;
        }

        .cv-project-block.featured {
          border-left-color: #1d4ed8;
          background: #fcfdff;
        }

        .cv-compact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.6rem;
        }

        @media (min-width: 640px) {
          .cv-compact-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .cv-compact-card {
          border: 1px solid #e2e8f0;
          padding: 0.6rem 0.75rem;
          background: #ffffff;
        }

        .cv-compact-card p {
          margin: 0.25rem 0 0 0;
          font-size: 0.8rem;
          color: #334155;
          line-height: 1.4;
        }

        .cv-inline-link {
          font-size: 0.74rem;
          font-weight: 600;
          margin-left: 6px;
          white-space: nowrap;
        }

        .cv-bottom-info {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 680px) {
          .cv-bottom-info {
            grid-template-columns: 1.05fr 1.1fr 0.95fr;
          }
        }

        .cv-mini-row {
          font-size: 0.82rem;
          color: #334155;
          line-height: 1.45;
          margin-bottom: 0.2rem;
        }

        .cv-mini-row strong {
          color: #0f172a;
        }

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
          .cv-project-block,
          .cv-compact-card,
          .cv-exp-entry {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          @page {
            size: A4 portrait;
            margin: 8.5mm 11mm 8mm 11mm;
          }
          .cv-contacts {
            flex-wrap: nowrap !important;
            justify-content: space-between;
            gap: 8px !important;
            font-size: 7.25pt !important;
            white-space: nowrap;
          }
          .cv-project-block {
            padding: 4px 7px !important;
            margin-bottom: 4.5px !important;
          }
          .cv-bullets li {
            font-size: 7.3pt !important;
            line-height: 1.26 !important;
          }
          .cv-compact-card {
            padding: 4px 6px !important;
          }
          .cv-compact-card p {
            font-size: 7pt !important;
            line-height: 1.25 !important;
          }
        }
      `}</style>

      <div className="cv-topbar">
        <Link href="/" className="cv-back-link">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
        <div className="cv-actions">
          <button onClick={handlePrint} className="cv-btn cv-btn-secondary" aria-label="Print CV">
            <Printer size={15} /> Print / Save PDF
          </button>
          <a href="/cv.pdf" download="Qsai_Al-Deeb_CV.pdf" className="cv-btn cv-btn-primary" aria-label="Download CV PDF">
            <Download size={15} /> Download PDF
          </a>
        </div>
      </div>

      <div className="cv-paper">
        <header className="cv-header">
          <div className="cv-header-top">
            <div>
              <h1 className="cv-name">Qsai Al-Deeb</h1>
              <div className="cv-headline">Full-Stack Systems Architect &amp; DevOps Engineer</div>
            </div>
            <div className="cv-location-badge">Palestine &middot; Available for Remote Roles</div>
          </div>

          <div className="cv-contacts">
            <span><strong>Phone:</strong> +970 594 543 169</span>
            <span><strong>Email:</strong> <a href="mailto:qsaiwolf@gmail.com">qsaiwolf@gmail.com</a></span>
            <span><strong>Portfolio:</strong> <a href="https://qsai.vehosts.com" target="_blank" rel="noopener noreferrer">qsai.vehosts.com</a></span>
            <span><strong>GitHub:</strong> <a href="https://github.com/qsaiwolf" target="_blank" rel="noopener noreferrer">github.com/qsaiwolf</a></span>
            <span><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/qsaiwolf/" target="_blank" rel="noopener noreferrer">linkedin.com/in/qsaiwolf</a></span>
          </div>
        </header>

        <section className="cv-section">
          <h2 className="cv-sec-title">Executive Summary</h2>
          <p className="cv-summary">
            Full-Stack Systems Architect and DevOps Engineer with 4+ years across web, mobile, and infrastructure systems. Follows an architecture-first, AI-assisted engineering workflow: defines system design, database/API contracts, security standards, and deployment pipelines while directing AI coding agents to accelerate implementation, then reviews, audits, tests, and ships the final systems. Delivered TypeScript monorepos, 3D WebGL platforms, Pterodactyl suites, and Linux/eBPF defense tooling.
          </p>
          <div className="cv-metrics">
            <div className="cv-metric-card">
              <div className="cv-metric-val">4+ Years</div>
              <div className="cv-metric-lbl">Full-Stack &amp; DevOps Delivery</div>
            </div>
            <div className="cv-metric-card">
              <div className="cv-metric-val">13+ Systems</div>
              <div className="cv-metric-lbl">Production &amp; Open-Source Repos</div>
            </div>
            <div className="cv-metric-card">
              <div className="cv-metric-val">48 Locales</div>
              <div className="cv-metric-lbl">Native RTL Engine (Slender Suite)</div>
            </div>
            <div className="cv-metric-card">
              <div className="cv-metric-val">10,365</div>
              <div className="cv-metric-lbl">Indexed &amp; Audited AI Agent Skills</div>
            </div>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-sec-title">Technical Skills</h2>
          <div className="cv-skills-grid">
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Languages</span>
              <span className="cv-skill-items">TypeScript, JavaScript, PHP, Python, Bash, SQL, Luau, Java, C, HTML5, CSS3</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Frontend &amp; 3D</span>
              <span className="cv-skill-items">React 19, Next.js 15/16 (App Router), Tailwind CSS v4, Three.js, React Three Fiber, Konva, TipTap, Zustand, TanStack Query, Framer Motion, EJS</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Mobile</span>
              <span className="cv-skill-items">React Native 0.79, Expo 53 (Expo Router, SQLite, FileSystem, SecureStore), Flutter, Offline-First PWA (OPFS, IndexedDB, Service Workers)</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Backend &amp; APIs</span>
              <span className="cv-skill-items">Node.js 22+, Fastify 5, Express.js, Laravel (PHP 8.1&ndash;8.4), REST APIs, GraphQL, OpenAPI/Swagger, SSE, WebSockets, discord.js, BullMQ, node-cron</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Data &amp; Storage</span>
              <span className="cv-skill-items">MySQL 8.0 (Spatial), PostgreSQL 16 (PostGIS), SQLite (FTS5), Redis 7, Prisma ORM, MinIO, Cloudflare R2/S3, MiniSearch</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">DevOps &amp; Infra</span>
              <span className="cv-skill-items">Docker &amp; Compose, Turborepo, pnpm Workspaces, GitHub Actions CI/CD, Linux Admin, AWS, DigitalOcean, Pterodactyl Panel/Wings, Cloudflare DNS API</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Security &amp; Auth</span>
              <span className="cv-skill-items">scrypt, RFC 6238 TOTP, HMAC-SHA256 OTP, AES-256-GCM, OAuth2 (Discord), RBAC, CSRF/XSS/CSP Nonce, eBPF/XDP, iptables/ip6tables, Cloudflare WAF, Fail2ban, Certbot</span>
            </div>
            <div className="cv-skill-row">
              <span className="cv-skill-cat">Testing &amp; Specialized</span>
              <span className="cv-skill-items">Spec-Driven &amp; AI-Assisted Workflows, Code &amp; Security Review, Vitest, Playwright, Node Test Runner, Biome, DICOM PS3.15, Tesseract OCR, Draco/glTF, FSRS, pdf-lib, i18n RTL Parity</span>
            </div>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-sec-title">Professional Experience</h2>

          <div className="cv-exp-entry">
            <div className="cv-entry-head">
              <span className="cv-entry-title">Full-Stack Developer &amp; Product Architect &middot; <span className="cv-org">VEHOSTS</span></span>
              <span className="cv-entry-meta">2021 &ndash; Present</span>
            </div>
            <ul className="cv-bullets">
              <li>Architected and reviewed modular SaaS platforms, client dashboards, and Discord-to-Pterodactyl provisioning systems using Node.js, Next.js, Laravel, Prisma, PostgreSQL, and MySQL.</li>
              <li>Directed architecture, feature scoping, QA review, and security hardening for the commercial <strong>Slender Theme Suite</strong> (Pterodactyl v1.11&ndash;v1.15), unifying 20+ add-on capabilities into one product.</li>
              <li>Standardized bilingual Arabic/English and 48-locale RTL specs, WCAG AA contrast tokens, and single-port production launchers for constrained VPS and Pterodactyl containers.</li>
            </ul>
          </div>

          <div className="cv-exp-entry">
            <div className="cv-entry-head">
              <span className="cv-entry-title">DevOps &amp; Infrastructure Engineer &middot; <span className="cv-org">Independent / Freelance</span></span>
              <span className="cv-entry-meta">2022 &ndash; Present</span>
            </div>
            <ul className="cv-bullets">
              <li>Built Dockerized environments, GitHub Actions CI/CD pipelines (typecheck, lint, i18n parity, build, tests), and self-healing Node.js startup scripts with automated <code>.env</code> key generation and incremental builds.</li>
              <li>Authored Linux hardening, automated SSL issuance via Let&rsquo;s Encrypt + Cloudflare DNS-01 API, dynamic DDNS firewall allowlisting, and two-layer eBPF/XDP + iptables Anti-DDoS toolkits for game servers.</li>
            </ul>
          </div>

          <div className="cv-exp-entry">
            <div className="cv-entry-head">
              <span className="cv-entry-title">Backend Architect &middot; <span className="cv-org">Various Startups &amp; Clients</span></span>
              <span className="cv-entry-meta">2020 &ndash; 2022</span>
            </div>
            <ul className="cv-bullets">
              <li>Designed REST and GraphQL APIs, event-driven background jobs, caching layers with Redis, and relational schemas across MySQL and PostgreSQL with Prisma ORM.</li>
              <li>Implemented authentication flows, role-based access control, audit logging, real-time SSE streams, and automated WhatsApp/SMTP notification workflows.</li>
            </ul>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-sec-title">Flagship Systems</h2>

          <div className="cv-project-block featured">
            <div className="cv-entry-head">
              <span className="cv-entry-title">PathoLens &mdash; Medical Imaging Platform &amp; 3D Anatomy Studio <span className="cv-tag-pill">Monorepo</span></span>
              <span className="cv-entry-meta">3 Apps &middot; 14 APIs &middot; 23 Test Files &middot; Private</span>
            </div>
            <div className="cv-value-line"><strong>Value Added:</strong> Unifies zero-PHI DICOM processing, interactive 3D anatomy, editorial review gating, and offline FSRS study into one multi-platform architecture.</div>
            <div className="cv-tech-line">Fastify 5 &middot; Next.js 15 &middot; React 19 &middot; Expo 53 / RN 0.79 &middot; Prisma / MySQL 8 &middot; Redis 7 &middot; Three.js / R3F &middot; Konva &middot; Turborepo &middot; MinIO / R2</div>
            <ul className="cv-bullets">
              <li><strong>Architecture:</strong> Built a pnpm + Turborepo monorepo unifying 3 apps (<code>api</code>, <code>web</code>, <code>mobile</code>) and 4 shared packages (<code>domain</code>, <code>i18n</code>, <code>tokens</code>, <code>validation</code>) across 14 bounded API modules with interactive Swagger/Scalar OpenAPI docs and a single-port production launcher.</li>
              <li><strong>2D Diagnostic Viewer &amp; 3D Anatomy Studio:</strong> Implemented progressive BlurHash-to-2560px WebP imaging with live Window/Level, invert/flip/rotate, bone-scale calibration, and side-by-side comparison, plus a Three.js / React Three Fiber studio using Draco-compressed Z-Anatomy GLB chunks, <code>three-mesh-bvh</code>, dissection cutaways, focal pathology overlays, and 3D calipers.</li>
              <li><strong>DICOM PS3.15 De-Identification &amp; Editorial Gate:</strong> Engineered metadata stripping (<code>dicom-parser</code>), burned-in text OCR screening (<code>tesseract.js</code>), hard <code>0x00</code> pixel redaction preserving L/R markers, Konva 0&ndash;1 vector annotations, TipTap bilingual authoring, bulk CSV+ZIP intake, and a code-enforced <code>REVIEWER != author</code> publish workflow.</li>
              <li><strong>Active Learning, Offline &amp; Security:</strong> Built a server-authoritative quiz runner (4 question types) driven by the 3-component FSRS spaced-repetition model, selective offline body-system packs (OPFS/IndexedDB/SW on web; <code>expo-sqlite</code> on mobile), PDF/QR exports (<code>pdf-lib</code>), pluggable runtime drivers (MySQL/JSON, Redis/LRU, S3/local), and CI-checked EN/AR RTL parity.</li>
            </ul>
          </div>

          <div className="cv-project-block featured">
            <div className="cv-entry-head">
              <span className="cv-entry-title">Slender Theme Suite &mdash; Pterodactyl Enterprise OS <span className="cv-tag-pill">Commercial</span></span>
              <span className="cv-entry-meta">25 Subsystems &middot; 5 Themes &middot; 48 Locales &middot; Private</span>
            </div>
            <div className="cv-value-line"><strong>Value Added:</strong> Consolidates 20+ paid Pterodactyl add-ons into one secure, 48-locale OS with RBAC, 2FA, DNS automation, and auditing.</div>
            <div className="cv-tech-line">Laravel / PHP 8.1&ndash;8.4 &middot; React &middot; TypeScript &middot; Blade &middot; AdminLTE &middot; Cloudflare DNS API &middot; Web Audio API &middot; MySQL &middot; CSS Logical RTL</div>
            <ul className="cv-bullets">
              <li><strong>5-in-1 Dual-Mode UI Engine:</strong> Built 5 signature themes (Nebula, Forge, Prism, Viper, Eclipse) with tailored Dark and Light formulations, 8 accent palettes plus custom HEX tokens, 9 canvas/shader login animations, a live <code>/admin/uiux</code> customizer with JSON preset import/export, and full AdminLTE + branded HTTP error page overhaul.</li>
              <li><strong>Authentication, RBAC &amp; Forensic Security:</strong> Implemented native Email 2FA, TOTP + QR setup, trusted devices, recovery codes, Artisan recovery CLI, Discord OAuth2 with a permanent identity registry graveyard, signed email verification, granular Admin RBAC with user overrides, custom subuser role presets, constant-time SFTP auth checks, and dual-layer forensic audit logging (DB + <code>LOCK_EX</code> flat file) with 0&ndash;100 heuristic risk scoring.</li>
              <li><strong>Hosting Automation &amp; Game Operations:</strong> Delivered Tactical Console 2.0 (procedural Web Audio alerts, offline command queue, crash detector, Zen mode), Cloudflare DNS subdomain manager (A/SRV + orphan pruning CLI), multi-game live player manager (Minecraft, Rust, FiveM, Source), server expiration/auto-suspend/renewal pipelines, SMTP email campaign engine, 12-addon marketplace, XSS-hardened custom pages with nonce CSP, and cryptographic integrity verifier (<code>slender:verify</code>).</li>
              <li><strong>Localization &amp; Accessibility:</strong> Synchronized 48 languages (including AR, FA, HE, UR native RTL) across React JSON and PHP AdminLTE catalogs with automated <code style={{ whiteSpace: "nowrap" }}>php -l</code> validation, logical CSS properties, mobile syntax coding toolbar, and WCAG AA contrast tokens.</li>
            </ul>
          </div>

          <div className="cv-project-block featured">
            <div className="cv-entry-head">
              <span className="cv-entry-title">Athar Oman &mdash; Multi-DB Tourism &amp; Security Platform <span className="cv-tag-pill">225 Tests</span></span>
              <span className="cv-entry-meta">53 API Routes &middot; 4 DB Adapters &middot; 23 Test Files &middot; Private</span>
            </div>
            <div className="cv-value-line"><strong>Value Added:</strong> Delivers portable multi-database architecture with a 12-pillar auth/security suite, zero-dependency SMTP engine, and self-healing container launcher.</div>
            <div className="cv-tech-line">Next.js 15 &middot; React 19 &middot; TypeScript &middot; Tailwind CSS v4 &middot; Zustand &middot; SQLite / PostgreSQL PostGIS / MySQL 8 Spatial &middot; Vitest &middot; Native SMTP</div>
            <ul className="cv-bullets">
              <li><strong>Multi-Database Clean Architecture:</strong> Engineered 53 RESTful API v1 route handlers, an interactive SVG map across 11 governorates and 13 villages, Haversine impact/carbon calculator, trip planner, offline emergency view, and swappable repository adapters for SQLite, PostgreSQL PostGIS (<code>ST_DWithin</code>/GIST), MySQL 8.0 Spatial, and In-Memory CI mode.</li>
              <li><strong>12-Pillar QW Security Suite &amp; Zero-Dependency SMTP:</strong> Built <code>scrypt</code> password hashing with bounded queue and memory clearing, RFC 6238 TOTP + HMAC-SHA256 OTP, AES-256-GCM trusted-device cookies, <code>tokenVersion</code> instant revocation, Sudo Mode, CSRF, dual IP/identifier rate limiting, and a native RFC 5321/5322 TCP/TLS SMTP client with bilingual HTML templates.</li>
              <li><strong>Verification &amp; Self-Healing Launcher:</strong> Covered by 23 Vitest files (225 test cases) and GitHub Actions CI. Built a single-file <code>start.js</code> launcher with automatic <code>.env</code> 256-bit secret generation, SHA-256 lockfile checks, migrations, memory-capped builds, and graceful shutdown for Pterodactyl.</li>
            </ul>
          </div>

          <div className="cv-project-block">
            <div className="cv-entry-head">
              <span className="cv-entry-title">Masaea Booking System &mdash; Real-Time Hall Reservations</span>
              <span className="cv-entry-meta">SSE Live &middot; Dual Storage &middot; Cron &middot; Private</span>
            </div>
            <div className="cv-value-line"><strong>Value Added:</strong> Eliminates double-booking conflicts via real-time SSE calendar sync, 24h auto-expiry cleanup, and UUID v4 WhatsApp magic-link confirmations.</div>
            <div className="cv-tech-line">Node.js &middot; Express 4 &middot; EJS &middot; Tailwind CSS v4 &middot; MySQL 8 / JSON Adapter &middot; SSE &middot; node-cron &middot; Helmet / CSRF / Winston</div>
            <ul className="cv-bullets">
              <li>Built interactive annual/monthly availability calendar with flexible slot modes (full day, evening, morning, custom hours), real-time push updates via Server-Sent Events (SSE), and automatic 24-hour negotiation timeout cleanup via <code>node-cron</code>.</li>
              <li>Added UUID v4 WhatsApp confirmation magic links, smart phone number normalization, conflict resolution UI, mandatory first-login admin password rotation, audit logs schema, UTF-8 Arabic CSV/Excel exports, rate limiting, CSRF, and dual JSON/MySQL storage adapters. <a className="cv-inline-link" href="https://masaea.vehosts.com" target="_blank" rel="noopener noreferrer">Live &nearr;</a></li>
            </ul>
          </div>

          <div className="cv-project-block">
            <div className="cv-entry-head">
              <span className="cv-entry-title">VeHosts Bot &amp; Hosting Management Platform</span>
              <span className="cv-entry-meta">2 Apps &middot; 8 Shared Pkgs &middot; Turborepo &middot; Private</span>
            </div>
            <div className="cv-value-line"><strong>Value Added:</strong> Turns Discord into a self-service hosting control plane with automated Pterodactyl provisioning, power actions, and full ticket transcripts.</div>
            <div className="cv-tech-line">TypeScript &middot; Next.js &middot; Tailwind CSS &middot; discord.js &middot; Prisma &middot; PostgreSQL &middot; Pterodactyl API</div>
            <ul className="cv-bullets">
              <li>Unified a Discord automation bot and Next.js admin dashboard in a Turborepo monorepo with shared <code>database</code>, <code>pterodactyl</code>, <code>mailer</code>, and <code>logger</code> packages.</li>
              <li>Automated server provisioning, suspend/unsuspend, extend, revoke, and live owner power controls (start/restart/stop) via Pterodactyl API, alongside support tickets with full transcripts, autoresponders (EXACT/CONTAINS/STARTS_WITH), Markdown templates, giveaways, and Discord audit logs.</li>
            </ul>
          </div>

          <div className="cv-compact-grid">
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Palestine Store <a className="cv-inline-link" href="https://store-palestine.vehosts.com" target="_blank" rel="noopener noreferrer">Live &nearr;</a></span>
                <span className="cv-entry-meta">E-Commerce</span>
              </div>
              <div className="cv-tech-line">Node.js &middot; React &middot; Express &middot; Prisma &middot; Tailwind CSS</div>
              <p>Mobile-first e-commerce platform with dynamic shopping cart, order management workflow, and full admin panel backed by Prisma ORM.</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Al-Deeb Family Platform <a className="cv-inline-link" href="http://deeb.vehosts.com" target="_blank" rel="noopener noreferrer">Live &nearr;</a></span>
                <span className="cv-entry-meta">Full-Stack</span>
              </div>
              <div className="cv-tech-line">Node.js &middot; React &middot; Prisma &middot; MySQL</div>
              <p>Family-management web application pairing a structured Node.js/Prisma MySQL backend API with a responsive React frontend.</p>
            </div>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-sec-title">Open Source, Security Tooling &amp; Specialized Engineering</h2>
          <div className="cv-compact-grid">
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">skill-ai &mdash; AI Agent Skills Library <a className="cv-inline-link" href="https://github.com/qsaiwolf/skill-ai" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a></span>
                <span className="cv-entry-meta">10,365 Skills &middot; 15 Domains</span>
              </div>
              <div className="cv-value-line">One audited FTS5 catalog replacing unvetted scattered agent scripts.</div>
              <div className="cv-tech-line">Python &middot; SQLite FTS5 &middot; Node CLI &middot; Supply-Chain Audit</div>
              <p>Indexed 10,365 skills across 15 domains (9,033 OSS <code>SKILL.md</code> + 1,568 executable scripts + 1,332 Agensi MCP listings) from 87 repos. Added 9 zero-dependency Python engineering calculators (medical, electrical, PCB, mechanical, civil, carpentry, FFmpeg, mining, 3D PBR), sparse-checkout installer, and security scanner quarantining 114 flagged entries.</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Anti-DDoS Server Protection <a className="cv-inline-link" href="https://github.com/qsaiwolf/anti-ddos-server-protection" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a></span>
                <span className="cv-entry-meta">L3/L4/L7 &middot; Open Source</span>
              </div>
              <div className="cv-value-line">Stops origin bypass and game UDP floods without paid proxy lock-in.</div>
              <div className="cv-tech-line">C (eBPF/XDP) &middot; iptables / ip6tables &middot; Bash &middot; Fail2ban &middot; WAF</div>
              <p>Open-source server-hardening toolkit combining Cloudflare-only HTTP/HTTPS iptables allowlisting, Layer 7 WAF/rate-limit rules, automated DDNS home-IP firewall updates for SSH, and a two-layer eBPF/XDP + game-specific iptables/Fail2ban shield framework (CS2, Minecraft, Rust, FiveM, Source, TeamSpeak 3).</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Certbot Cloudflare Automation <a className="cv-inline-link" href="https://github.com/qsaiwolf/certbot-cloudflare-automation" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a></span>
                <span className="cv-entry-meta">DNS-01 &middot; Open Source</span>
              </div>
              <div className="cv-value-line">Zero-touch wildcard SSL issuance for firewalled and internal hosts.</div>
              <div className="cv-tech-line">Bash &middot; Let&rsquo;s Encrypt &middot; Cloudflare DNS API</div>
              <p>Automated SSL issuance and renewal workflow using DNS-01 validation for primary, multi-level wildcard subdomains, and internal/firewalled hosts with secured root-only credentials (<code>chmod 600</code>).</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Tower Wars (Roblox)</span>
                <span className="cv-entry-meta">148 Luau &middot; 15 Locales &middot; Private</span>
              </div>
              <div className="cv-value-line">Zero-asset procedural 60 FPS UI with automated overlap QA.</div>
              <div className="cv-tech-line">Luau &middot; Procedural UI &middot; Python QA &middot; 15 Locales</div>
              <p>Competitive tower-defense game featuring the procedural Citadel Obsidian UI system (zero external UI images), 15-language RTL parity, bot AI abilities, automated layout/overlap verification scripts, and Stylua/Selene CI standards.</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">decompiler-amxx (Lysis-Java Fork)</span>
                <span className="cv-entry-meta">Java RE Fork &middot; Private</span>
              </div>
              <div className="cv-value-line">Extends legacy AMX Mod X / SourcePawn bytecode recovery &amp; debugging.</div>
              <div className="cv-tech-line">Java &middot; Gradle &middot; SourcePawn / AMX Mod X</div>
              <p>Improved Java decompiler supporting dynamic array opcodes, tampered section-name tables, complex boolean logic chains, multidimensional/string arrays, float operators, and AMX Mod X plugin inspection.</p>
            </div>
            <div className="cv-compact-card">
              <div className="cv-entry-head">
                <span className="cv-entry-title">Published AI Skills &amp; Portfolio <a className="cv-inline-link" href="https://qsai.vehosts.com" target="_blank" rel="noopener noreferrer">Live &nearr;</a></span>
                <span className="cv-entry-meta">2 Marketplace &middot; Public</span>
              </div>
              <div className="cv-value-line">Packaged reusable engineering standards into monetized agent skills.</div>
              <div className="cv-tech-line">Agensi MCP &middot; Next.js 16 &middot; React 19 &middot; TypeScript</div>
              <p>Published commercial agent packages on Agensi (<a href="https://agensi.io/skills/qw-account-system-pro" target="_blank" rel="noopener noreferrer">QW Account System Pro</a>, <a href="https://agensi.io/skills/amxx-pawn-expert-decompiler" target="_blank" rel="noopener noreferrer">AMXX Pawn Expert &amp; Decompiler</a>) and built <a href="https://github.com/qsaiwolf/qsai" target="_blank" rel="noopener noreferrer">qsai.vehosts.com</a> with interactive CV, terminal preloader, and SEO cards.</p>
            </div>
          </div>
        </section>

        <section className="cv-section cv-bottom-info">
          <div>
            <h2 className="cv-sec-title">Education</h2>
            <div className="cv-mini-row"><strong>B.Sc. in Computer Engineering</strong></div>
            <div className="cv-mini-row">Palestine Polytechnic University (PPU)</div>
            <div className="cv-mini-row" style={{ color: "#64748b" }}>3rd Year &middot; In Progress &middot; Hebron, Palestine</div>
          </div>
          <div>
            <h2 className="cv-sec-title">Methodology &amp; Focus Areas</h2>
            <div className="cv-mini-row">
              <strong>AI-Assisted Delivery:</strong> Architecture specs, multi-agent orchestration, code &amp; security review, QA gates (transparency: majority of recent codebases implemented via AI workflows under direct architectural review).
            </div>
            <div className="cv-mini-row">
              <strong>Core Focus:</strong> Monorepos, RBAC/auth hardening, Linux/eBPF defense, self-healing CI/CD &amp; RTL systems.
            </div>
          </div>
          <div>
            <h2 className="cv-sec-title">Languages &amp; Availability</h2>
            <div className="cv-mini-row"><strong>Arabic:</strong> Native (LTR/RTL i18n)</div>
            <div className="cv-mini-row"><strong>English:</strong> Technical Proficiency</div>
            <div className="cv-mini-row"><strong>Availability:</strong> Remote / Full-Time / Contract</div>
          </div>
        </section>
      </div>
    </div>
  );
}
