export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type CaseStudy = {
  id: string;
  name: string;
  tag: string;
  problem: string;
  actions: string[];
  results: string[];
  stack: string[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type StackGroup = {
  title: string;
  core: string[];
  also: string[];
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    cvTitle: string;
    cvDescription: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchLanguage: string;
    mainNav: string;
  };
  nav: {
    about: string;
    projects: string;
    experience: string;
    stack: string;
    contact: string;
    cv: string;
  };
  hero: {
    availability: string;
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    downloadCv: string;
    metrics: Metric[];
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    privateNote: string;
    labels: { problem: string; actions: string; results: string; stack: string };
    items: CaseStudy[];
  };
  experience: {
    kicker: string;
    title: string;
    jobs: Job[];
    educationTitle: string;
    education: { title: string; institution: string; period: string }[];
  };
  stack: {
    kicker: string;
    title: string;
    subtitle: string;
    coreLabel: string;
    alsoLabel: string;
    groups: StackGroup[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    channels: { email: string; linkedin: string; github: string; whatsapp: string };
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      errors: {
        name: string;
        email: string;
        message: string;
        rateLimited: string;
        unavailable: string;
        generic: string;
      };
    };
  };
  footer: {
    rights: string;
    builtWith: string;
  };
  cv: {
    back: string;
    print: string;
    downloadPdf: string;
    summaryTitle: string;
    summary: string;
    resultsTitle: string;
    results: string[];
    experienceTitle: string;
    educationTitle: string;
    skillsTitle: string;
    languagesTitle: string;
    languages: { name: string; level: string }[];
    location: string;
  };
};
