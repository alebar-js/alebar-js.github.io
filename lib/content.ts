/** All site copy lives here. Keep the facts in step with the résumé. */

export const site = {
  url: "https://alebar-js.vercel.app",
  name: "Alejandro Barnola",
  title: "Alejandro Barnola, Software Engineer",
  description:
    "Software engineer working in React, TypeScript and Node.js. Currently at FloQast, previously at American Express, and building Courtify for racquet sports clubs.",
};

export const contact = {
  email: "alebarnola96@gmail.com",
  linkedin: "https://www.linkedin.com/in/alejandro-barnola",
  github: "https://github.com/alebar-js",
};

export const highlights = [
  {
    figure: "60–90%",
    text: "faster core page loads for enterprise clients with large datasets",
  },
  {
    figure: "8 apps",
    text: "adopted the design system I built",
  },
  {
    figure: "5+ apps",
    text: "moved to TypeScript while I led frontend development",
  },
];

export type Job = {
  company: string;
  role: string;
  dates: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "FloQast",
    role: "Software Engineer",
    dates: "Jun 2024 – Present",
    points: [
      "Cut core page load times by 60–90% for Enterprise clients with large datasets.",
      "Delivered an event-driven SFTP ingestion pipeline on AWS SQS and Lambda.",
      "Proposed and built a shared RTK Query client for a single-spa microfrontend architecture, which reduced duplicate requests.",
      "Built a standardized ERP integration layer for NetSuite and QuickBooks with full feature parity.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-stack Engineer",
    dates: "Nov 2025 – Present",
    points: [
      "Building Courtify, a white-label event and tournament platform for racquet sports clubs.",
      "Own the whole product, from public pages and admin tools to AI-assisted scheduling.",
    ],
  },
  {
    company: "American Express",
    role: "Software Engineer",
    dates: "Jan 2021 – Jun 2024",
    points: [
      "Led frontend development and the TypeScript migration across 5+ React applications.",
      "Built a centralized design system adopted by 8 applications.",
      "Architected REST and GraphQL integrations across 5+ services.",
      "Worked with UX and Product to deliver financial applications at scale.",
    ],
  },
];

export type Project = {
  title: string;
  text: string;
  stack: string[];
  look: "blue" | "coral" | "violet" | "ink";
  art: "calendar" | "cubes" | "layout" | "code";
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Courtify",
    text: "A white-label platform where racquet sports clubs run tournaments, clinics and leagues under their own brand.",
    stack: ["Next.js", "TypeScript", "MongoDB"],
    look: "blue",
    art: "calendar",
  },
  {
    title: "Wrapp3D",
    text: "Your Spotify top artists and albums as 3D scenes, with audio previews.",
    stack: ["Next.js", "Three.js", "OAuth 2.0"],
    look: "ink",
    art: "cubes",
    links: [
      { label: "Live site", href: "https://wrapp3d.vercel.app/" },
      { label: "Source on GitHub", href: "https://github.com/alebar-js/wrapp3d" },
    ],
  },
  {
    title: "The Agency",
    text: "A landing page built from a concept design by a talented friend.",
    stack: ["Figma", "Next.js", "Tailwind CSS"],
    look: "coral",
    art: "layout",
  },
  {
    title: "This portfolio",
    text: "Parallax, draggable logos and the card you’re holding.",
    stack: ["Next.js", "TypeScript", "Motion"],
    look: "violet",
    art: "code",
    links: [
      { label: "Source on GitHub", href: "https://github.com/alebar-js/alebar-js.github.io" },
    ],
  },
];

export const skills = [
  {
    area: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux and RTK Query", "Tailwind CSS", "Sass", "Three.js"],
  },
  {
    area: "Backend and data",
    items: ["Node.js", "Java", "Spring Boot", "GraphQL", "REST", "SQL", "NoSQL"],
  },
  {
    area: "Cloud and tools",
    items: ["AWS (SQS, Lambda)", "GCP", "Vite", "Webpack", "single-spa", "Figma"],
  },
  {
    area: "AI coding tools",
    items: ["Claude Code", "Cursor", "GitHub Copilot"],
  },
];
