const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Qsai Al-Deeb - CV</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm 10mm 15mm;
    }
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111827;
      background: #ffffff;
      line-height: 1.45;
      font-size: 9.6pt;
    }
    .container {
      width: 100%;
      max-width: 100%;
    }
    header {
      text-align: left;
      margin-bottom: 10px;
    }
    h1 {
      font-size: 24pt;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.03em;
      line-height: 1.1;
      margin-bottom: 3px;
    }
    .headline {
      font-size: 10.5pt;
      font-weight: 500;
      color: #475569;
      margin-bottom: 6px;
    }
    .contact-row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 8.8pt;
      color: #334155;
    }
    .contact-row a {
      color: #0284c7;
      text-decoration: none;
      font-weight: 500;
    }
    .contact-item {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .divider {
      width: 100%;
      height: 2px;
      background: #0f172a;
      margin-top: 8px;
      margin-bottom: 10px;
    }

    section {
      margin-bottom: 10px;
    }
    .section-title {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.18em;
      color: #64748b;
      text-transform: uppercase;
      margin-bottom: 5px;
    }

    .profile-text {
      color: #334155;
      font-size: 9.3pt;
      line-height: 1.48;
      text-align: justify;
    }

    .skills-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 2px;
    }
    .skills-table tr {
      border-bottom: 1px solid #f1f5f9;
    }
    .skills-table tr:last-child {
      border-bottom: none;
    }
    .skills-category {
      width: 120px;
      font-weight: 600;
      color: #0f172a;
      font-size: 9pt;
      padding: 3px 0;
      vertical-align: top;
    }
    .skills-list {
      color: #334155;
      font-size: 9pt;
      padding: 3px 0;
      line-height: 1.35;
    }

    .entry {
      margin-bottom: 7px;
    }
    .entry:last-child {
      margin-bottom: 0;
    }
    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }
    .entry-title {
      font-size: 9.8pt;
      font-weight: 700;
      color: #0f172a;
    }
    .entry-tech {
      font-size: 8.3pt;
      color: #64748b;
      font-weight: 500;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .entry-desc {
      color: #334155;
      font-size: 9pt;
      line-height: 1.35;
    }

    .project-grid {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Qsai Al-Deeb</h1>
      <div class="headline">Full-Stack Developer &amp; DevOps Engineer &middot; Palestine</div>
      <div class="contact-row">
        <span class="contact-item"><strong>Phone:</strong> +970 594 543 169</span>
        <span class="contact-item"><strong>Email:</strong> <a href="mailto:qsaiwolf@gmail.com">qsaiwolf@gmail.com</a></span>
        <span class="contact-item"><strong>GitHub:</strong> <a href="https://github.com/qsaiwolf">github.com/qsaiwolf</a></span>
        <span class="contact-item"><strong>Portfolio:</strong> <a href="https://qsai.vehosts.com">qsai.vehosts.com</a></span>
      </div>
      <div class="divider"></div>
    </header>

    <section>
      <div class="section-title">PROFILE</div>
      <p class="profile-text">
        Full-Stack Developer and DevOps Engineer with experience across the complete development lifecycle &mdash; from frontend and backend architecture to databases, deployment, server administration, security, and performance optimization.
      </p>
    </section>

    <section>
      <div class="section-title">SKILLS</div>
      <table class="skills-table">
        <tr>
          <td class="skills-category">Frontend</td>
          <td class="skills-list">React, Next.js, TypeScript, JavaScript, Tailwind CSS</td>
        </tr>
        <tr>
          <td class="skills-category">Mobile</td>
          <td class="skills-list">Flutter</td>
        </tr>
        <tr>
          <td class="skills-category">Backend</td>
          <td class="skills-list">Node.js, Express.js, Laravel, PHP, GraphQL, REST APIs</td>
        </tr>
        <tr>
          <td class="skills-category">Databases</td>
          <td class="skills-list">MySQL, PostgreSQL, Redis, Prisma ORM</td>
        </tr>
        <tr>
          <td class="skills-category">DevOps &amp; Cloud</td>
          <td class="skills-list">Docker, GitHub Actions, AWS, DigitalOcean, Linux, CI/CD</td>
        </tr>
        <tr>
          <td class="skills-category">Security</td>
          <td class="skills-list">Cloudflare WAF, SSL/Certbot, eBPF, iptables, Anti-DDoS</td>
        </tr>
      </table>
    </section>

    <section>
      <div class="section-title">PROJECTS</div>
      <div class="project-grid">
        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Al-Deeb Family Platform</span>
            <span class="entry-tech">Node.js, React, Prisma, MySQL</span>
          </div>
          <div class="entry-desc">
            Comprehensive family-management platform with a full backend API and modern React frontend.
          </div>
        </div>

        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Palestine Store</span>
            <span class="entry-tech">Node.js, React, Express, Prisma, Tailwind CSS</span>
          </div>
          <div class="entry-desc">
            Advanced e-commerce platform with admin panel, shopping cart, order management, and mobile-first design.
          </div>
        </div>

        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Masaea Booking System</span>
            <span class="entry-tech">Node.js, Express, EJS, MySQL</span>
          </div>
          <div class="entry-desc">
            Booking platform with interactive calendar, real-time updates via Server-Sent Events, and admin dashboard.
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="section-title">OPEN SOURCE &amp; TOOLS</div>
      <div class="project-grid">
        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Anti-DDoS Server Protection</span>
            <span class="entry-tech">eBPF, iptables, Cloudflare WAF</span>
          </div>
          <div class="entry-desc">
            Server-hardening toolkit with Cloudflare WAF rules, dynamic IP whitelisting, and eBPF/iptables filtering for high-load game servers.
          </div>
        </div>

        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Certbot Cloudflare Automation</span>
            <span class="entry-tech">Bash, DNS API, SSL/TLS</span>
          </div>
          <div class="entry-desc">
            Automated SSL certificate issuance and renewal system via the Cloudflare DNS API with zero downtime.
          </div>
        </div>

        <div class="entry">
          <div class="entry-header">
            <span class="entry-title">Qsai Personal Portfolio</span>
            <span class="entry-tech">Next.js, React, TypeScript</span>
          </div>
          <div class="entry-desc">
            Personal portfolio and interactive CV platform built with modern TypeScript, dark mode aesthetics, and micro-interactions.
          </div>
        </div>
      </div>
    </section>
  </div>
</body>
</html>
`;

const tempHtml = path.join(__dirname, 'cv_temp.html');
const outputPdf = path.join(__dirname, '..', 'public', 'cv.pdf');

fs.writeFileSync(tempHtml, htmlContent, 'utf-8');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const command = `"${chromePath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${outputPdf}" --no-pdf-header-footer "${tempHtml}"`;

console.log('Generating PDF via Chrome...');
execSync(command);

if (fs.existsSync(tempHtml)) {
  fs.unlinkSync(tempHtml);
}

const stats = fs.statSync(outputPdf);
console.log(`Successfully generated ${outputPdf} (${stats.size} bytes)`);
