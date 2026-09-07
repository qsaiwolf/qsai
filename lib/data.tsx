import { GitMerge, Layout, Workflow } from "lucide-react";
import { Project, ExperienceData, OSSProject } from "../types";

export const ossProjects: OSSProject[] = [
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

export const projects: Project[] = [
  {
    title: "عائلة الديب (Al-Deeb Family)",
    description: "A comprehensive platform featuring backend API and React frontend for family management, powered by Prisma ORM.",
    tech: ["Node.js", "React", "Prisma", "MySQL"],
    demo: "http://deeb.vehosts.com/",
    github: "https://github.com/qsaiwolf",
    image: "/images/project1.jpg"
  },
  {
    title: "متجر فلسطين (Palestine Store)",
    description: "An advanced e-commerce platform with a powerful admin panel, dynamic cart, order management, and a responsive Mobile-First design.",
    tech: ["Node.js", "React", "Express", "Prisma", "Tailwind CSS"],
    demo: "https://store-palestine.vehosts.com/",
    github: "https://github.com/qsaiwolf",
    image: "/images/project2.jpg"
  },
  {
    title: "قاعات مسايا (Masaea Booking System)",
    description: "A lightweight booking system featuring an interactive calendar, Real-Time updates (SSE), and an integrated admin dashboard.",
    tech: ["Node.js", "Express", "EJS", "MySQL"],
    demo: "https://masaea.vehosts.com/",
    github: "https://github.com/qsaiwolf",
    image: "/images/project1.jpg"
  }
];

export const experiences: ExperienceData[] = [
  {
    title: "DevOps & Infrastructure Engineer",
    company: "Freelance",
    date: "2022 - Present",
    icon: <GitMerge size={24} />,
    description: "Implemented self-healing CI/CD pipelines, containerized environments, zero-downtime deployments and high availability setups.",
    skills: ["Docker", "GitHub Actions", "AWS", "Linux", "Cloudflare WAF", "eBPF / iptables", "SSL / Certbot"]
  },
  {
    title: "Full-Stack Developer",
    company: "VEHOSTS",
    date: "2021 - Present",
    icon: <Layout size={24} />,
    description: "Architected modular SaaS platforms with SSR for SEO and performance, backed by robust Node.js & Laravel APIs.",
    skills: ["Node.js", "Laravel", "React", "Next.js", "TypeScript", "Tailwind CSS", "EJS"]
  },
  {
    title: "Backend Architect",
    company: "Various Startups",
    date: "2020 - 2022",
    icon: <Workflow size={24} />,
    description: "Designed microservices and event-driven architectures for complex business logic with clean, testable codebases.",
    skills: ["Microservices", "System Design", "Redis", "GraphQL", "REST APIs", "PostgreSQL", "Prisma ORM", "MySQL"]
  }
];
