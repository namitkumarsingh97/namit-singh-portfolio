import fieldAssistLogo from "../assets/logos/fieldassist.svg";
import laminaarLogo from "../assets/logos/laminaar.svg";
import newtonLogo from "../assets/logos/newton.svg";
import providenceLogo from "../assets/logos/providence.svg";
import heroPortrait from "../assets/profile.jpeg";
export type { HeroActionVariant } from "../types/content";

import type {
  Achievement,
  ContactProfile,
  Experience,
  HeroContent,
  Project,
  SkillCategory,
} from "../types/content";

export const heroContent: HeroContent = {
  tagline: "Building bold, scalable experiences for the web3 era",
  name: "Namit Kumar Singh",
  roles: ["Software Developer", "Full-Stack Engineer", "Product Crafter"],
  description:
    "Dedicated engineer with 5+ years building resilient, cloud-ready experiences across React, Vue, Node.js, and modern infra. I translate complex workflows into elegant UX, streamline release pipelines, and obsess over performance budgets.",
  portrait: heroPortrait,
  portraitAlt: "Portrait of Namit Kumar Singh",
  actions: [
    {
      label: "View Resume",
      href: "https://drive.google.com/file/d/1r6T2MoBPap5Qc2jW_g-TfqylwSBbNpuO/view?usp=sharing",
      variant: "primary",
    },
    { label: "Let’s Collaborate", href: "#contact", variant: "secondary" },
  ],
  stats: [
    { label: "Years in Mission-Critical Teams", value: "5+" },
    { label: "Reusable Components Delivered", value: "40+" },
    { label: "Build Time Improvement", value: "60%" },
  ],
};

export const navLinks = [
  { label: "Vision", href: "#hero" },
  { label: "Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const skills: SkillCategory[] = [
  {
    title: "Interface Engineering",
    items: [
      "React",
      "Vue",
      "Next.js",
      "Tailwind",
      "Redux Toolkit",
      "TypeScript",
    ],
  },
  {
    title: "Systems & APIs",
    items: ["Node.js", "Express", "REST", "MVC", "MongoDB", "MySQL"],
  },
  {
    title: "DevOps & Cloud",
    items: ["AWS S3", "Azure", "GitHub Actions", "CI/CD Pipelines"],
  },
  {
    title: "Practices",
    items: [
      "Performance Optimization",
      "Agile Delivery",
      "Code Reviews",
      "System Design",
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: "FieldAssist",
    role: "Software Developer",
    start: "Sep 2025",
    end: "Present",
    logo: fieldAssistLogo,
    summary:
      "Elevating the SFA platform used by FMCG & CPG powerhouses with Vue.js, TypeScript, and real-time analytics.",
    bullets: [
      "Shipped UX revamps that improved route-to-market visibility for field teams.",
      "Partnered with cross-functional squads to embed sales automation insights into the product.",
    ],
    stack: ["Vue.js", "TypeScript", "Analytics"],
  },
  {
    company: "Providence Adworks",
    role: "Software Engineer",
    start: "Nov 2024",
    end: "Aug 2025",
    logo: providenceLogo,
    summary:
      "Delivered commerce-ready tooling from API tier to delightful cart & checkout experiences.",
    bullets: [
      "Built Node.js + Express APIs with Razorpay EMI workflows and hardened role-based auth.",
      "Orchestrated AWS S3 media pipelines and responsive Next.js storefront components.",
    ],
    stack: ["Node.js", "Next.js", "Redux Toolkit", "AWS"],
  },
  {
    company: "Laminaar Aviation Infotech",
    role: "Associate Software Engineer",
    start: "Mar 2022",
    end: "Nov 2024",
    logo: laminaarLogo,
    summary:
      "Scaled aviation ops products (ARMS NG, ATSM, tablet) through reusable frontend systems.",
    bullets: [
      "Delivered 15+ shared React modules and Redux state layers across mission-critical suites.",
      "Optimized SQL routines and APIs, cutting load times by ~20% for ops dashboards.",
    ],
    stack: ["React", "Redux", "SQL", "CI/CD"],
  },
  {
    company: "Newton School",
    role: "Software Engineer Intern",
    start: "May 2021",
    end: "Feb 2022",
    logo: newtonLogo,
    summary:
      "Built production-simulated MERN apps under senior mentorship with cloud deployments.",
    bullets: [
      "Owned REST API delivery, deployments, and performance experiments.",
    ],
    stack: ["MERN", "Cloud"],
  },
];

export const projects: Project[] = [
  {
    title: "Astropathways – Astrology Platform",
    stack: ["Next.js", "Node.js", "MongoDB", "AWS S3"],
    description:
      "Full-stack platform with secure booking flows, media pipelines on S3, and live content editing with ISR-style updates.",
    live: "https://astropathways.com",
  },
  {
    title: "Real-Time Chat App",
    stack: ["Node.js", "Socket.IO", "React", "MongoDB"],
    description:
      "WebSocket driven chat with JWT auth, persistent history, and optimistic UI interactions.",
    live: "https://real-time-chatapp-8e45.onrender.com",
    code: "https://github.com/namitkumarsingh97/real-time-chatapp",
  },
  {
    title: "JWT Auth System",
    stack: ["Node.js", "Express", "MongoDB"],
    description:
      "Hardened auth service with refresh tokens, hashed credentials, and role-based permissions.",
    code: "https://github.com/namitkumarsingh97/jwt-authentication",
  },
  {
    title: "Weather Intelligence",
    stack: ["Node.js", "Express", "OpenWeatherMap"],
    description:
      "Server-side rendered app surfacing hyper-local weather insights with resilient API handling.",
    code: "https://github.com/namitkumarsingh97/nodejs-weather-app",
  },
];

export const achievements: Achievement[] = [
  {
    label: "Build size reduction",
    value: "80MB → 9MB",
    detail: "Modular imports, lazy loading, bundle hygiene.",
  },
  {
    label: "Build acceleration",
    value: "60% faster",
    detail: "Webpack tuning + parallelized GitHub Actions.",
  },
  {
    label: "Performance boost",
    value: "+20%",
    detail: "API refactors & UI state instrumentation.",
  },
];

export const contact: ContactProfile = {
  email: "namit.techie@gmail.com",
  phone: "+91 70652 57606",
  location: "Remote • India",
  links: [
    { label: "LinkedIn", href: "https://linkedin.com/in/namitkumarsingh" },
    { label: "GitHub", href: "https://github.com/namitkumarsingh97" },
  ],
};
