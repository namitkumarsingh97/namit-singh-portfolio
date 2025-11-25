export type HeroActionVariant = "primary" | "secondary";

export type HeroAction = {
  label: string;
  href: string;
  variant: HeroActionVariant;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type HeroContent = {
  tagline: string;
  name: string;
  roles: string[];
  description: string;
  portrait: string;
  portraitAlt: string;
  actions: HeroAction[];
  stats: HeroStat[];
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  bullets: string[];
  stack: string[];
  logo: string;
};

export type Project = {
  title: string;
  stack: string[];
  description: string;
  live?: string;
  code?: string;
};

export type Achievement = {
  label: string;
  value: string;
  detail: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export type ContactProfile = {
  email: string;
  phone: string;
  location: string;
  links: ContactLink[];
};
