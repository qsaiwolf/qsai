const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Qsai Al-Deeb - Curriculum Vitae</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 8.5mm 11mm 8mm 11mm;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    :root {
      --ink: #0f172a;
      --ink-soft: #1e293b;
      --body: #334155;
      --muted: #64748b;
      --line: #cbd5e1;
      --line-soft: #e2e8f0;
      --accent: #1d4ed8;
      --accent-bg: #eff6ff;
      --surface: #f8fafc;
    }

    body {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      color: var(--ink-soft);
      background: #ffffff;
      font-size: 8.15pt;
      line-height: 1.34;
    }

    a {
      color: var(--accent);
      text-decoration: none;
    }

    .page {
      width: 100%;
      page-break-after: always;
      break-after: page;
      display: flex;
      flex-direction: column;
      height: 279mm;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    .page-body {
      flex: 1 1 auto;
    }

    /* Header (Page 1) */
    .cv-header {
      border-bottom: 2px solid var(--ink);
      padding-bottom: 7px;
      margin-bottom: 8px;
    }

    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      margin-bottom: 4px;
    }

    h1 {
      font-size: 21pt;
      font-weight: 800;
      color: var(--ink);
      letter-spacing: -0.025em;
      line-height: 1.05;
    }

    .headline {
      font-size: 9.8pt;
      font-weight: 600;
      color: var(--accent);
      margin-top: 2px;
    }

    .location-badge {
      font-size: 8pt;
      font-weight: 600;
      color: var(--body);
      background: var(--surface);
      border: 1px solid var(--line);
      padding: 3px 8px;
      border-radius: 3px;
      white-space: nowrap;
    }

    .contact-bar {
      display: flex;
      flex-wrap: nowrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 7.25pt;
      color: var(--body);
      white-space: nowrap;
    }

    .contact-bar strong {
      color: var(--ink);
      font-weight: 600;
    }

    /* Running Header (Page 2) */
    .running-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1.5px solid var(--ink);
      padding-bottom: 3px;
      margin-bottom: 5.5px;
      font-size: 7.5pt;
      color: var(--muted);
    }

    .running-header strong {
      color: var(--ink);
      font-size: 8.8pt;
      letter-spacing: 0.01em;
    }

    /* Footer */
    .page-footer {
      border-top: 1px solid var(--line-soft);
      padding-top: 3px;
      margin-top: 4px;
      display: flex;
      justify-content: space-between;
      font-size: 6.9pt;
      color: var(--muted);
    }

    /* Section Headings */
    section {
      margin-bottom: 8.5px;
    }

    section:last-child {
      margin-bottom: 0;
    }

    .section-title {
      font-size: 7.7pt;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink);
      border-bottom: 1px solid var(--line);
      padding-bottom: 2px;
      margin-bottom: 5px;
    }

    .summary-text {
      font-size: 8.2pt;
      color: var(--body);
      line-height: 1.38;
      text-align: left;
    }

    /* Metrics Strip */
    .metrics-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 7px;
      margin-top: 6px;
    }

    .metric-card {
      background: var(--surface);
      border: 1px solid var(--line-soft);
      border-left: 2.5px solid var(--accent);
      padding: 4px 7px;
    }

    .metric-val {
      font-size: 10.2pt;
      font-weight: 800;
      color: var(--ink);
      line-height: 1.1;
    }

    .metric-lbl {
      font-size: 6.9pt;
      color: var(--muted);
      margin-top: 1px;
    }

    /* Skills Table */
    .skills-table {
      width: 100%;
      border-collapse: collapse;
    }

    .skills-table tr {
      border-bottom: 1px solid #f1f5f9;
    }

    .skills-table tr:last-child {
      border-bottom: none;
    }

    .skills-cat {
      width: 112px;
      font-weight: 700;
      color: var(--ink);
      font-size: 7.8pt;
      padding: 2.5px 6px 2.5px 0;
      vertical-align: top;
      white-space: nowrap;
    }

    .skills-val {
      font-size: 7.8pt;
      color: var(--body);
      padding: 2.5px 0;
      line-height: 1.3;
    }

    /* Experience Entries */
    .exp-entry {
      margin-bottom: 5.5px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .exp-entry:last-child {
      margin-bottom: 0;
    }

    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 1px;
    }

    .entry-title {
      font-size: 8.65pt;
      font-weight: 700;
      color: var(--ink);
    }

    .entry-org {
      font-weight: 600;
      color: var(--accent);
    }

    .entry-meta {
      font-size: 7.45pt;
      font-weight: 600;
      color: var(--muted);
      white-space: nowrap;
      font-family: "Cascadia Code", Consolas, ui-monospace, Menlo, monospace;
    }

    .tech-line {
      font-size: 6.6pt;
      color: var(--muted);
      font-family: "Cascadia Code", Consolas, ui-monospace, Menlo, monospace;
      margin-bottom: 1.5px;
      letter-spacing: -0.015em;
    }

    .value-line {
      font-size: 7.15pt;
      font-weight: 600;
      color: var(--ink-soft);
      margin-bottom: 2px;
      line-height: 1.24;
    }

    .value-line strong {
      color: var(--accent);
      font-weight: 700;
    }

    .page-2 .value-line {
      font-size: 6.95pt;
      margin-bottom: 1.5px;
    }

    .compact-card .value-line {
      font-size: 6.65pt;
      color: var(--accent);
      font-weight: 600;
      margin: 1px 0 1.5px 0;
      line-height: 1.2;
    }

    .tag-pill {
      display: inline-block;
      font-size: 6.45pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--accent);
      background: var(--accent-bg);
      border: 1px solid #bfdbfe;
      border-radius: 2px;
      padding: 0.5px 4px;
      margin-left: 5px;
      vertical-align: middle;
    }

    ul.bullets {
      margin: 1.5px 0 0 13px;
      padding: 0;
    }

    ul.bullets li {
      font-size: 7.85pt;
      color: var(--body);
      line-height: 1.32;
      margin-bottom: 1.5px;
    }

    ul.bullets li strong {
      color: var(--ink-soft);
      font-weight: 600;
    }

    /* Page 2 balanced density */
    .page-2 section {
      margin-bottom: 4.5px;
    }
    .page-2 .section-title {
      margin-bottom: 3px;
    }
    .page-2 .project-block {
      padding: 3.2px 6.5px;
      margin-bottom: 3.5px;
    }
    .page-2 ul.bullets {
      margin: 1px 0 0 12px;
    }
    .page-2 ul.bullets li {
      font-size: 6.95pt;
      line-height: 1.21;
      margin-bottom: 0.8px;
    }
    .page-2 .entry-title {
      font-size: 7.95pt;
    }
    .page-2 .entry-meta {
      font-size: 6.65pt;
    }
    .page-2 .compact-grid {
      gap: 4px;
    }
    .page-2 .compact-card {
      padding: 3px 5.5px;
    }
    .page-2 .compact-card .entry-title {
      font-size: 7.35pt;
    }
    .page-2 .compact-card .tech-line {
      font-size: 6.2pt;
      margin-bottom: 0.8px;
    }
    .page-2 .compact-card p {
      font-size: 6.65pt;
      line-height: 1.2;
      margin-top: 0.8px;
    }
    .page-2 .mini-row {
      font-size: 6.95pt;
      line-height: 1.23;
    }

    /* Project Cards */
    .project-block {
      padding: 5px 8px;
      border: 1px solid var(--line-soft);
      border-left: 2.5px solid var(--ink);
      background: #ffffff;
      margin-bottom: 6px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .project-block.featured {
      border-left-color: var(--accent);
      background: #fcfdff;
    }

    .project-block:last-child {
      margin-bottom: 0;
    }

    .compact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }

    .compact-card {
      border: 1px solid var(--line-soft);
      padding: 5px 7px;
      background: #ffffff;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .compact-card .entry-title {
      font-size: 8.1pt;
    }

    .compact-card p {
      font-size: 7.45pt;
      color: var(--body);
      line-height: 1.3;
      margin-top: 1.5px;
    }

    .inline-link {
      font-size: 7.1pt;
      font-weight: 600;
      color: var(--accent);
      margin-left: 5px;
      white-space: nowrap;
    }

    /* Three-column footer metadata section */
    .bottom-info {
      display: grid;
      grid-template-columns: 1.05fr 1.1fr 0.95fr;
      gap: 10px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .mini-row {
      font-size: 7.75pt;
      color: var(--body);
      line-height: 1.34;
    }

    .mini-row strong {
      color: var(--ink);
    }
  </style>
</head>
<body>

  <!-- ======================= PAGE 1 ======================= -->
  <div class="page">
    <div class="page-body">

      <header class="cv-header">
        <div class="header-top">
          <div>
            <h1>Qsai Al-Deeb</h1>
            <div class="headline">Full-Stack Systems Architect &amp; DevOps Engineer</div>
          </div>
          <div class="location-badge">Palestine &middot; Available for Remote Roles</div>
        </div>
        <div class="contact-bar">
          <span><strong>Phone:</strong> +970 594 543 169</span>
          <span><strong>Email:</strong> <a href="mailto:qsaiwolf@gmail.com">qsaiwolf@gmail.com</a></span>
          <span><strong>Portfolio:</strong> <a href="https://qsai.vehosts.com">qsai.vehosts.com</a></span>
          <span><strong>GitHub:</strong> <a href="https://github.com/qsaiwolf">github.com/qsaiwolf</a></span>
          <span><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/qsaiwolf/">linkedin.com/in/qsaiwolf</a></span>
        </div>
      </header>

      <section>
        <div class="section-title">Executive Summary</div>
        <p class="summary-text">
          Full-Stack Systems Architect and DevOps Engineer with 4+ years across web, mobile, and infrastructure systems. Follows an architecture-first, AI-assisted engineering workflow: defines system design, database/API contracts, security standards, and deployment pipelines while directing AI coding agents to accelerate implementation, then reviews, audits, tests, and ships the final systems. Delivered TypeScript monorepos, 3D WebGL platforms, Pterodactyl suites, and Linux/eBPF defense tooling.
        </p>
        <div class="metrics-strip">
          <div class="metric-card">
            <div class="metric-val">4+ Years</div>
            <div class="metric-lbl">Full-Stack &amp; DevOps Delivery</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">13+ Systems</div>
            <div class="metric-lbl">Production &amp; Open-Source Repos</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">48 Locales</div>
            <div class="metric-lbl">Native RTL Engine (Slender Suite)</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">10,365</div>
            <div class="metric-lbl">Indexed &amp; Audited AI Agent Skills</div>
          </div>
        </div>
      </section>

      <section>
        <div class="section-title">Technical Skills</div>
        <table class="skills-table">
          <tr>
            <td class="skills-cat">Languages</td>
            <td class="skills-val">TypeScript, JavaScript, PHP, Python, Bash, SQL, Luau, Java, C, HTML5, CSS3</td>
          </tr>
          <tr>
            <td class="skills-cat">Frontend &amp; 3D</td>
            <td class="skills-val">React 19, Next.js 15/16 (App Router), Tailwind CSS v4, Three.js, React Three Fiber, Konva, TipTap, Zustand, TanStack Query, Framer Motion, EJS</td>
          </tr>
          <tr>
            <td class="skills-cat">Mobile</td>
            <td class="skills-val">React Native 0.79, Expo 53 (Expo Router, SQLite, FileSystem, SecureStore), Flutter, Offline-First PWA (OPFS, IndexedDB, Service Workers)</td>
          </tr>
          <tr>
            <td class="skills-cat">Backend &amp; APIs</td>
            <td class="skills-val">Node.js 22+, Fastify 5, Express.js, Laravel (PHP 8.1&ndash;8.4), REST APIs, GraphQL, OpenAPI/Swagger, SSE, WebSockets, discord.js, BullMQ, node-cron</td>
          </tr>
          <tr>
            <td class="skills-cat">Data &amp; Storage</td>
            <td class="skills-val">MySQL 8.0 (Spatial), PostgreSQL 16 (PostGIS), SQLite (FTS5), Redis 7, Prisma ORM, MinIO, Cloudflare R2/S3, MiniSearch</td>
          </tr>
          <tr>
            <td class="skills-cat">DevOps &amp; Infra</td>
            <td class="skills-val">Docker &amp; Compose, Turborepo, pnpm Workspaces, GitHub Actions CI/CD, Linux Admin, AWS, DigitalOcean, Pterodactyl Panel/Wings, Cloudflare DNS API</td>
          </tr>
          <tr>
            <td class="skills-cat">Security &amp; Auth</td>
            <td class="skills-val">scrypt, RFC 6238 TOTP, HMAC-SHA256 OTP, AES-256-GCM, OAuth2 (Discord), RBAC, CSRF/XSS/CSP Nonce, eBPF/XDP, iptables/ip6tables, Cloudflare WAF, Fail2ban, Certbot</td>
          </tr>
          <tr>
            <td class="skills-cat">Testing &amp; Specialized</td>
            <td class="skills-val">Spec-Driven &amp; AI-Assisted Workflows, Code &amp; Security Review, Vitest, Playwright, Node Test Runner, Biome, DICOM PS3.15, Tesseract OCR, Draco/glTF, FSRS, pdf-lib, i18n RTL Parity</td>
          </tr>
        </table>
      </section>

      <section>
        <div class="section-title">Professional Experience</div>

        <div class="exp-entry">
          <div class="entry-head">
            <span class="entry-title">Full-Stack Developer &amp; Product Architect &middot; <span class="entry-org">VEHOSTS</span></span>
            <span class="entry-meta">2021 &ndash; Present</span>
          </div>
          <ul class="bullets">
            <li>Architected and reviewed modular SaaS platforms, client dashboards, and Discord-to-Pterodactyl provisioning systems using Node.js, Next.js, Laravel, Prisma, PostgreSQL, and MySQL.</li>
            <li>Directed architecture, feature scoping, QA review, and security hardening for the commercial <strong>Slender Theme Suite</strong> (Pterodactyl v1.11&ndash;v1.15), unifying 20+ add-on capabilities into one product.</li>
            <li>Standardized bilingual Arabic/English and 48-locale RTL specs, WCAG AA contrast tokens, and single-port production launchers for constrained VPS and Pterodactyl containers.</li>
          </ul>
        </div>

        <div class="exp-entry">
          <div class="entry-head">
            <span class="entry-title">DevOps &amp; Infrastructure Engineer &middot; <span class="entry-org">Independent / Freelance</span></span>
            <span class="entry-meta">2022 &ndash; Present</span>
          </div>
          <ul class="bullets">
            <li>Built Dockerized environments, GitHub Actions CI/CD pipelines (typecheck, lint, i18n parity, build, tests), and self-healing Node.js startup scripts with automated <code>.env</code> key generation and incremental builds.</li>
            <li>Authored Linux hardening, automated SSL issuance via Let&rsquo;s Encrypt + Cloudflare DNS-01 API, dynamic DDNS firewall allowlisting, and two-layer eBPF/XDP + iptables Anti-DDoS toolkits for game servers.</li>
          </ul>
        </div>

        <div class="exp-entry">
          <div class="entry-head">
            <span class="entry-title">Backend Architect &middot; <span class="entry-org">Various Startups &amp; Clients</span></span>
            <span class="entry-meta">2020 &ndash; 2022</span>
          </div>
          <ul class="bullets">
            <li>Designed REST and GraphQL APIs, event-driven background jobs, caching layers with Redis, and relational schemas across MySQL and PostgreSQL with Prisma ORM.</li>
            <li>Implemented authentication flows, role-based access control, audit logging, real-time SSE streams, and automated WhatsApp/SMTP notification workflows.</li>
          </ul>
        </div>
      </section>

      <section>
        <div class="section-title">Flagship Systems</div>

        <div class="project-block featured">
          <div class="entry-head">
            <span class="entry-title">PathoLens &mdash; Medical Imaging Platform &amp; 3D Anatomy Studio <span class="tag-pill">Monorepo</span></span>
            <span class="entry-meta">3 Apps &middot; 14 APIs &middot; 23 Test Files &middot; Private</span>
          </div>
          <div class="value-line"><strong>Value Added:</strong> Unifies zero-PHI DICOM processing, interactive 3D anatomy, editorial review gating, and offline FSRS study into one multi-platform architecture.</div>
          <div class="tech-line">Fastify 5 &middot; Next.js 15 &middot; React 19 &middot; Expo 53/RN 0.79 &middot; Prisma/MySQL 8 &middot; Redis 7 &middot; Three.js/R3F &middot; Konva &middot; Turborepo &middot; R2/MinIO</div>
          <ul class="bullets">
            <li><strong>Architecture:</strong> Built a pnpm + Turborepo monorepo unifying 3 apps (<code>api</code>, <code>web</code>, <code>mobile</code>) and 4 shared packages (<code>domain</code>, <code>i18n</code>, <code>tokens</code>, <code>validation</code>) across 14 bounded API modules with interactive Swagger/Scalar OpenAPI docs and a single-port production launcher.</li>
            <li><strong>2D Diagnostic Viewer &amp; 3D Anatomy Studio:</strong> Implemented progressive BlurHash-to-2560px WebP imaging with live Window/Level, invert/flip/rotate, bone-scale calibration, and side-by-side comparison, plus a Three.js / React Three Fiber studio using Draco-compressed Z-Anatomy GLB chunks, <code>three-mesh-bvh</code>, dissection cutaways, focal pathology overlays, and 3D calipers.</li>
            <li><strong>DICOM PS3.15 De-Identification &amp; Editorial Gate:</strong> Engineered metadata stripping (<code>dicom-parser</code>), burned-in text OCR screening (<code>tesseract.js</code>), hard <code>0x00</code> pixel redaction preserving L/R markers, Konva 0&ndash;1 vector annotations, TipTap bilingual authoring, bulk CSV+ZIP intake, and a code-enforced <code>REVIEWER != author</code> publish workflow.</li>
            <li><strong>Active Learning, Offline &amp; Security:</strong> Built a server-authoritative quiz runner (4 question types) driven by the 3-component FSRS spaced-repetition model, selective offline body-system packs (OPFS/IndexedDB/SW on web; <code>expo-sqlite</code> on mobile), PDF/QR exports (<code>pdf-lib</code>), pluggable runtime drivers (MySQL/JSON, Redis/LRU, S3/local), and CI-checked EN/AR RTL parity.</li>
          </ul>
        </div>
      </section>

    </div>

    <div class="page-footer">
      <span>Qsai Al-Deeb &middot; Full-Stack Systems Architect &amp; DevOps Engineer</span>
      <span>qsaiwolf@gmail.com &middot; Page 1 of 2</span>
    </div>
  </div>

  <!-- ======================= PAGE 2 ======================= -->
  <div class="page page-2">
    <div class="page-body">

      <div class="running-header">
        <span><strong>Qsai Al-Deeb</strong> &middot; Full-Stack Systems Architect &amp; DevOps Engineer</span>
        <span>github.com/qsaiwolf &middot; qsai.vehosts.com</span>
      </div>

      <section>
        <div class="section-title">Flagship Systems (Continued)</div>

        <div class="project-block featured">
          <div class="entry-head">
            <span class="entry-title">Slender Theme Suite &mdash; Pterodactyl Enterprise OS <span class="tag-pill">Commercial</span></span>
            <span class="entry-meta">25 Subsystems &middot; 5 Themes &middot; 48 Locales &middot; Private</span>
          </div>
          <div class="value-line"><strong>Value Added:</strong> Consolidates 20+ paid Pterodactyl add-ons into one secure, 48-locale OS with RBAC, 2FA, DNS automation, and auditing.</div>
          <div class="tech-line">Laravel / PHP 8.1&ndash;8.4 &middot; React &middot; TypeScript &middot; Blade &middot; AdminLTE &middot; Cloudflare DNS &middot; Web Audio &middot; MySQL &middot; Logical RTL</div>
          <ul class="bullets">
            <li><strong>5-in-1 Dual-Mode UI Engine:</strong> Built 5 signature themes (Nebula, Forge, Prism, Viper, Eclipse) with tailored Dark and Light formulations, 8 accent palettes plus custom HEX tokens, 9 canvas/shader login animations, a live <code>/admin/uiux</code> customizer with JSON preset import/export, and full AdminLTE + branded HTTP error page overhaul.</li>
            <li><strong>Authentication, RBAC &amp; Forensic Security:</strong> Implemented native Email 2FA, TOTP + QR setup, trusted devices, recovery codes, Artisan recovery CLI, Discord OAuth2 with a permanent identity registry graveyard, signed email verification, granular Admin RBAC with user overrides, custom subuser role presets, constant-time SFTP auth checks, and dual-layer forensic audit logging (DB + <code>LOCK_EX</code> flat file) with 0&ndash;100 heuristic risk scoring.</li>
            <li><strong>Hosting Automation &amp; Game Operations:</strong> Delivered Tactical Console 2.0 (procedural Web Audio alerts, offline command queue, crash detector, Zen mode), Cloudflare DNS subdomain manager (A/SRV + orphan pruning CLI), multi-game live player manager (Minecraft, Rust, FiveM, Source), server expiration/auto-suspend/renewal pipelines, SMTP email campaign engine, 12-addon marketplace, XSS-hardened custom pages with nonce CSP, and cryptographic integrity verifier (<code>slender:verify</code>).</li>
            <li><strong>Localization &amp; Accessibility:</strong> Synchronized 48 languages (including AR, FA, HE, UR native RTL) across React JSON and PHP AdminLTE catalogs with automated <code style="white-space: nowrap;">php -l</code> validation, logical CSS properties, mobile syntax coding toolbar, and WCAG AA contrast tokens.</li>
          </ul>
        </div>

        <div class="project-block featured">
          <div class="entry-head">
            <span class="entry-title">Athar Oman &mdash; Multi-DB Tourism &amp; Security Platform <span class="tag-pill">225 Tests</span></span>
            <span class="entry-meta">53 API Routes &middot; 4 DB Adapters &middot; 23 Test Files &middot; Private</span>
          </div>
          <div class="value-line"><strong>Value Added:</strong> Delivers portable multi-database architecture with a 12-pillar auth/security suite, zero-dependency SMTP engine, and self-healing container launcher.</div>
          <div class="tech-line">Next.js 15 &middot; React 19 &middot; TypeScript &middot; Tailwind v4 &middot; Zustand &middot; SQLite / PostGIS / MySQL 8 Spatial &middot; Vitest &middot; Native SMTP</div>
          <ul class="bullets">
            <li><strong>Multi-Database Clean Architecture:</strong> Engineered 53 RESTful API v1 route handlers, an interactive SVG map across 11 governorates and 13 villages, Haversine impact/carbon calculator, trip planner, offline emergency view, and swappable repository adapters for SQLite, PostgreSQL PostGIS (<code>ST_DWithin</code>/GIST), MySQL 8.0 Spatial, and In-Memory CI mode.</li>
            <li><strong>12-Pillar QW Security Suite &amp; Zero-Dependency SMTP:</strong> Built <code>scrypt</code> password hashing with bounded queue and memory clearing, RFC 6238 TOTP + HMAC-SHA256 OTP, AES-256-GCM trusted-device cookies, <code>tokenVersion</code> instant revocation, Sudo Mode, CSRF, dual IP/identifier rate limiting, and a native RFC 5321/5322 TCP/TLS SMTP client with bilingual HTML templates.</li>
            <li><strong>Verification &amp; Self-Healing Launcher:</strong> Covered by 23 Vitest files (225 test cases) and GitHub Actions CI. Built a single-file <code>start.js</code> launcher with automatic <code>.env</code> 256-bit secret generation, SHA-256 lockfile checks, migrations, memory-capped builds, and graceful shutdown for Pterodactyl.</li>
          </ul>
        </div>

        <div class="project-block">
          <div class="entry-head">
            <span class="entry-title">Masaea Booking System &mdash; Real-Time Hall Reservations</span>
            <span class="entry-meta">SSE Live &middot; Dual Storage &middot; Cron &middot; Private</span>
          </div>
          <div class="value-line"><strong>Value Added:</strong> Eliminates double-booking conflicts via real-time SSE calendar sync, 24h auto-expiry cleanup, and UUID v4 WhatsApp magic-link confirmations.</div>
          <div class="tech-line">Node.js &middot; Express 4 &middot; EJS &middot; Tailwind CSS v4 &middot; MySQL 8 / JSON Adapter &middot; SSE &middot; node-cron &middot; Helmet / CSRF / Winston</div>
          <ul class="bullets">
            <li>Built interactive annual/monthly availability calendar with flexible slot modes (full day, evening, morning, custom hours), real-time push updates via Server-Sent Events (SSE), and automatic 24-hour negotiation timeout cleanup via <code>node-cron</code>.</li>
            <li>Added UUID v4 WhatsApp confirmation magic links, smart phone number normalization, conflict resolution UI, mandatory first-login admin password rotation, audit logs schema, UTF-8 Arabic CSV/Excel exports, rate limiting, CSRF, and dual JSON/MySQL storage adapters. <a class="inline-link" href="https://masaea.vehosts.com">Live &nearr;</a></li>
          </ul>
        </div>

        <div class="project-block">
          <div class="entry-head">
            <span class="entry-title">VeHosts Bot &amp; Hosting Management Platform</span>
            <span class="entry-meta">2 Apps &middot; 8 Shared Pkgs &middot; Turborepo &middot; Private</span>
          </div>
          <div class="value-line"><strong>Value Added:</strong> Turns Discord into a self-service hosting control plane with automated Pterodactyl provisioning, power actions, and full ticket transcripts.</div>
          <div class="tech-line">TypeScript &middot; Next.js &middot; Tailwind CSS &middot; discord.js &middot; Prisma &middot; PostgreSQL &middot; Pterodactyl API</div>
          <ul class="bullets">
            <li>Unified a Discord automation bot and Next.js admin dashboard in a Turborepo monorepo with shared <code>database</code>, <code>pterodactyl</code>, <code>mailer</code>, and <code>logger</code> packages.</li>
            <li>Automated server provisioning, suspend/unsuspend, extend, revoke, and live owner power controls (start/restart/stop) via Pterodactyl API, alongside support tickets with full transcripts, autoresponders (EXACT/CONTAINS/STARTS_WITH), Markdown templates, giveaways, and Discord audit logs.</li>
          </ul>
        </div>

        <div class="compact-grid">
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Palestine Store <a class="inline-link" href="https://store-palestine.vehosts.com">Live &nearr;</a></span>
              <span class="entry-meta">E-Commerce</span>
            </div>
            <div class="tech-line">Node.js &middot; React &middot; Express &middot; Prisma &middot; Tailwind CSS</div>
            <p>Mobile-first e-commerce platform with dynamic shopping cart, order management workflow, and full admin panel backed by Prisma ORM.</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Al-Deeb Family Platform <a class="inline-link" href="http://deeb.vehosts.com">Live &nearr;</a></span>
              <span class="entry-meta">Full-Stack</span>
            </div>
            <div class="tech-line">Node.js &middot; React &middot; Prisma &middot; MySQL</div>
            <p>Family-management web application pairing a structured Node.js/Prisma MySQL backend API with a responsive React frontend.</p>
          </div>
        </div>
      </section>

      <section>
        <div class="section-title">Open Source, Security Tooling &amp; Specialized Engineering</div>

        <div class="compact-grid" style="margin-bottom: 0;">
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">skill-ai &mdash; AI Agent Skills Library <a class="inline-link" href="https://github.com/qsaiwolf/skill-ai">GitHub &nearr;</a></span>
              <span class="entry-meta">10,365 Skills &middot; 15 Domains</span>
            </div>
            <div class="value-line">One audited FTS5 catalog replacing unvetted scattered agent scripts.</div>
            <div class="tech-line">Python &middot; SQLite FTS5 &middot; Node CLI &middot; Supply-Chain Audit</div>
            <p>Indexed 10,365 skills across 15 domains (9,033 OSS <code>SKILL.md</code> + 1,568 executable scripts + 1,332 Agensi MCP listings) from 87 repos. Added 9 zero-dependency Python engineering calculators (medical, electrical, PCB, mechanical, civil, carpentry, FFmpeg, mining, 3D PBR), sparse-checkout installer, and security scanner quarantining 114 flagged entries.</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Anti-DDoS Server Protection <a class="inline-link" href="https://github.com/qsaiwolf/anti-ddos-server-protection">GitHub &nearr;</a></span>
              <span class="entry-meta">L3/L4/L7 &middot; Open Source</span>
            </div>
            <div class="value-line">Stops origin bypass and game UDP floods without paid proxy lock-in.</div>
            <div class="tech-line">C (eBPF/XDP) &middot; iptables / ip6tables &middot; Bash &middot; Fail2ban &middot; WAF</div>
            <p>Open-source server-hardening toolkit combining Cloudflare-only HTTP/HTTPS iptables allowlisting, Layer 7 WAF/rate-limit rules, automated DDNS home-IP firewall updates for SSH, and a two-layer eBPF/XDP + game-specific iptables/Fail2ban shield framework (CS2, Minecraft, Rust, FiveM, Source, TeamSpeak 3).</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Certbot Cloudflare Automation <a class="inline-link" href="https://github.com/qsaiwolf/certbot-cloudflare-automation">GitHub &nearr;</a></span>
              <span class="entry-meta">DNS-01 &middot; Open Source</span>
            </div>
            <div class="value-line">Zero-touch wildcard SSL issuance for firewalled and internal hosts.</div>
            <div class="tech-line">Bash &middot; Let&rsquo;s Encrypt &middot; Cloudflare DNS API</div>
            <p>Automated SSL issuance and renewal workflow using DNS-01 validation for primary, multi-level wildcard subdomains, and internal/firewalled hosts with secured root-only credentials (<code>chmod 600</code>).</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Tower Wars (Roblox)</span>
              <span class="entry-meta">148 Luau &middot; 15 Locales &middot; Private</span>
            </div>
            <div class="value-line">Zero-asset procedural 60 FPS UI with automated overlap QA.</div>
            <div class="tech-line">Luau &middot; Procedural UI &middot; Python QA &middot; 15 Locales</div>
            <p>Competitive tower-defense game featuring the procedural Citadel Obsidian UI system (zero external UI images), 15-language RTL parity, bot AI abilities, automated layout/overlap verification scripts, and Stylua/Selene CI standards.</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">decompiler-amxx (Lysis-Java Fork)</span>
              <span class="entry-meta">Java RE Fork &middot; Private</span>
            </div>
            <div class="value-line">Extends legacy AMX Mod X / SourcePawn bytecode recovery &amp; debugging.</div>
            <div class="tech-line">Java &middot; Gradle &middot; SourcePawn / AMX Mod X</div>
            <p>Improved Java decompiler supporting dynamic array opcodes, tampered section-name tables, complex boolean logic chains, multidimensional/string arrays, float operators, and AMX Mod X plugin inspection.</p>
          </div>
          <div class="compact-card">
            <div class="entry-head">
              <span class="entry-title">Published AI Skills &amp; Portfolio <a class="inline-link" href="https://qsai.vehosts.com">Live &nearr;</a></span>
              <span class="entry-meta">2 Marketplace &middot; Public</span>
            </div>
            <div class="value-line">Packaged reusable engineering standards into monetized agent skills.</div>
            <div class="tech-line">Agensi MCP &middot; Next.js 16 &middot; React 19 &middot; TypeScript</div>
            <p>Published commercial agent packages on Agensi (<a href="https://agensi.io/skills/qw-account-system-pro">QW Account System Pro</a>, <a href="https://agensi.io/skills/amxx-pawn-expert-decompiler">AMXX Pawn Expert &amp; Decompiler</a>) and built <a href="https://github.com/qsaiwolf/qsai">qsai.vehosts.com</a> with interactive CV, terminal preloader, and SEO cards.</p>
          </div>
        </div>
      </section>

      <section class="bottom-info">
        <div>
          <div class="section-title">Education</div>
          <div class="mini-row"><strong>B.Sc. in Computer Engineering</strong></div>
          <div class="mini-row">Palestine Polytechnic University (PPU)</div>
          <div class="mini-row" style="color: var(--muted);">3rd Year &middot; In Progress &middot; Hebron, Palestine</div>
        </div>
        <div>
          <div class="section-title">Methodology &amp; Focus Areas</div>
          <div class="mini-row">
            <strong>AI-Assisted Delivery:</strong> Architecture specs, multi-agent orchestration, code &amp; security review, QA gates (transparency: majority of recent codebases implemented via AI workflows under direct architectural review).
          </div>
          <div class="mini-row" style="margin-top: 1.5px;">
            <strong>Core Focus:</strong> Monorepos, RBAC/auth hardening, Linux/eBPF defense, self-healing CI/CD &amp; RTL systems.
          </div>
        </div>
        <div>
          <div class="section-title">Languages &amp; Availability</div>
          <div class="mini-row"><strong>Arabic:</strong> Native (LTR/RTL i18n)</div>
          <div class="mini-row"><strong>English:</strong> Technical Proficiency</div>
          <div class="mini-row"><strong>Availability:</strong> Remote / Full-Time / Contract</div>
        </div>
      </section>

    </div>

    <div class="page-footer">
      <span>Qsai Al-Deeb &middot; Curriculum Vitae &middot; qsai.vehosts.com</span>
      <span>+970 594 543 169 &middot; Page 2 of 2</span>
    </div>
  </div>

</body>
</html>
`;

const tempHtml = path.join(__dirname, 'cv_temp.html');
const outputPdf = path.join(__dirname, '..', 'public', 'cv.pdf');

fs.writeFileSync(tempHtml, htmlContent, 'utf-8');

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const chromePath = chromeCandidates.find((p) => fs.existsSync(p));
if (!chromePath) {
  throw new Error('Could not find Chrome or Edge executable for headless PDF generation.');
}

const command = `"${chromePath}" --headless=new --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${outputPdf}" --no-pdf-header-footer "${tempHtml}"`;

console.log('Generating PDF via headless browser:', chromePath);
try {
  execSync(command, { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tempHtml)) {
    fs.unlinkSync(tempHtml);
  }
}

const stats = fs.statSync(outputPdf);
console.log(`Successfully generated ${outputPdf} (${stats.size} bytes)`);
