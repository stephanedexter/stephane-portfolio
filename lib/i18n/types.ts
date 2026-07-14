export type Locale = "en" | "fr";

export interface NavDict {
  home: string;
  about: string;
  research: string;
  projects: string;
  publications: string;
  certifications: string;
  demos: string;
  blog: string;
  contact: string;
}

export interface FooterDict {
  bio: string;
  navigationTitle: string;
  connectTitle: string;
  location: string;
  rights: string;
  builtWith: string;
}

export interface CommonDict {
  readArticle: string;
  openDemo: string;
  details: string;
  viewPdf: string;
  bibtex: string;
  citation: string;
  verifyCredential: string;
  certificate: string;
  certificatePdf: string;
  downloadCv: string;
  viewProjects: string;
  explore: string;
  backToBlog: string;
  backToDemos: string;
  copyLink: string;
  copied: string;
  close: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HighlightItem {
  title: string;
  description: string;
  href: string;
}

export interface HomeDict {
  tagline: string;
  namePrefix: string;
  nameSuffix: string;
  intro: string;
  stats: StatItem[];
  highlights: HighlightItem[];
}

export interface ExperienceItem {
  title: string;
  org: string;
  description: string;
}

export interface AboutDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  intro: string;
  chips: string[];
  infoCard: { field: string; institution: string; area: string; languages: string };
  infoCardValues: { field: string; institution: string; area: string; languages: string };
  experienceEyebrow: string;
  experienceTitle: string;
  experience: ExperienceItem[];
}

export interface ResearchAxis {
  title: string;
  tag: string;
  color: string;
  border: string;
  description: string;
}

export interface ResearchDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  chips: string[];
  axes: ResearchAxis[];
  visionEyebrow: string;
  visionTitle: string;
  visionText: string;
  steps: { number: string; label: string }[];
}

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  github: string;
}

export interface ProjectsDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  intro: string;
  items: ProjectItem[];
}

export interface PublicationItem {
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: string;
  abstract: string;
  tags: string[];
  bibtex: string;
}

export interface PublicationsDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  items: PublicationItem[];
}

export interface CertificationItem {
  title: string;
  organization: string;
  description: string;
  gradient: string;
  verify: string;
  pdf?: string;
  issued: string;
  skills: string[];
}

export interface CertificationsDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  intro: string;
  items: CertificationItem[];
}

export interface DemoItem {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  gradient: string;
  tags: string[];
  metrics: { label: string; value: string }[];
}

export interface DemosDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  dashboard1Title: string;
  dashboard1Desc: string;
  dashboard2Title: string;
  dashboard2Desc: string;
  chartDayLabel: string;
  chartPatientsLabel: string;
  chartWaitingLabel: string;
  items: DemoItem[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  description: string;
  gradient: string;
  content: string[];
}

export interface BlogDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  intro: string;
  articles: BlogArticle[];
}

export interface ContactDict {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  infoTitle: string;
  emailLabel: string;
  linkedinLabel: string;
  linkedinValue: string;
  githubLabel: string;
  locationLabel: string;
  locationValue: string;
  formTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  sendMessage: string;
  successMessage: string;
  errorMessage: string;
}

export interface Dictionary {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  nav: NavDict;
  footer: FooterDict;
  common: CommonDict;
  home: HomeDict;
  about: AboutDict;
  research: ResearchDict;
  projects: ProjectsDict;
  publications: PublicationsDict;
  certifications: CertificationsDict;
  demos: DemosDict;
  blog: BlogDict;
  contact: ContactDict;
}
