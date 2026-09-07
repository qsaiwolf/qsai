import { ReactNode } from "react";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  demo: string;
  github?: string;
  image?: string;
}

export interface ExperienceData {
  title: string;
  company: string;
  date: string;
  icon: ReactNode;
  description: string;
  skills: string[];
}

export interface OSSProject {
  name: string;
  description: string;
  lang: string;
  url: string;
}
