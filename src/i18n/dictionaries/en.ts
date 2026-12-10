import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Jonas Oliveira · Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer (Node.js, TypeScript, React, Next.js, NestJS, .NET). 5+ years building systems that cut costs and turn weeks of process into minutes. Open to remote work.",
    cvTitle: "Resume · Jonas Oliveira",
    cvDescription:
      "Resume of Jonas Oliveira, Full Stack Software Engineer: experience, key results, education and technical skills.",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle light/dark theme",
    switchLanguage: "Language",
    mainNav: "Main navigation",
  },
  nav: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    stack: "Stack",
    contact: "Contact",
    cv: "Resume",
  },
  hero: {
    availability: "Open to remote opportunities",
    eyebrow: "Full Stack Software Engineer · Brazil",
    title: "Systems that cut costs and turn weeks of process into minutes.",
    lead: "5+ years shipping end to end with Node.js, TypeScript, React, Next.js, NestJS and .NET. At Minas Verde Group (a John Deere dealership), I built the software and data engineering functions from scratch for 9 companies and ~650 employees.",
    primaryCta: "Get in touch",
    downloadCv: "Download resume (PDF)",
    metrics: [
      { value: "−84%", label: "infrastructure cost", detail: "from ~BRL 25k to ~BRL 4k per month" },
      { value: "16 → 2–3 min", label: "deployment time", detail: "CI/CD with GitHub Actions built from scratch" },
      { value: "5k/month", label: "requests from weeks to minutes", detail: "on the ORION process platform" },
    ],
  },
  about: {
    kicker: "About",
    title: "Engineering close to the business, from requirements to production.",
    paragraphs: [
      "I have been a Full Stack Software Engineer since 2021. At Minas Verde Group, a John Deere dealership with 9 companies, 48 branches and ~650 employees, I built the software and data engineering functions from scratch. I now lead data and AI engineering, set architecture and standards, and mentor developers and the data team.",
      "I work alongside sales, finance, controlling, HR and procurement: I understand the problem, design the architecture and ship something that changes how people work. I also build AI into products (agents with function calling, RAG and embeddings) and use AI-assisted development every day.",
    ],
    facts: [
      { label: "Based in", value: "Lavras, Brazil · open to remote" },
      { label: "Experience", value: "5+ years (since 2021)" },
      { label: "Education", value: "B.Sc. Computer Science · Unincor" },
      { label: "Languages", value: "Portuguese (native) · English (advanced)" },
    ],
  },
  projects: {
    kicker: "Projects",
    title: "Case studies in production",
    subtitle: "Internal systems at Minas Verde Group. Problem, what I did, results and stack.",
    privateNote: "Private company projects: no public repositories or internal data.",
    labels: { problem: "Problem", actions: "What I did", results: "Results", stack: "Stack" },
    items: [
      {
        id: "orion",
        name: "ORION",
        tag: "Process platform",
        problem:
          "Cross-department requests, non-conformities, onboarding and procurement ran on Fluig, spreadsheets, paper, email and Teams, taking weeks and requiring manual re-entry into the ERP.",
        actions: [
          "Technical owner and lead developer (~76% of 2,800+ commits): defined the architecture and led other developers.",
          "API with 570+ endpoints and a frontend with 150+ screens, real time with Socket.IO, jobs with distributed locking and audit logging.",
          "22 integrations with the TOTVS Protheus ERP.",
        ],
        results: [
          "~5,000 requests/month: from weeks to minutes",
          "Non-conformities: from months to under 72 h",
          "Digital onboarding: from days to minutes",
          "~2 h/day of manual re-entry removed",
        ],
        stack: ["Node.js", "TypeScript", "Express", "TypeORM", "SQL Server", "Next.js", "React", "MUI", "Socket.IO"],
      },
      {
        id: "minerva",
        name: "Minerva and Data Hub",
        tag: "Data, BI and AI",
        problem:
          "Executives and controlling relied on spreadsheets, a previous BI tool and ad hoc reports, with no standardized KPIs across the 9 companies.",
        actions: [
          "Conceived, designed and built the platform alone: a TypeScript monorepo with a medallion pipeline, lineage and reconciliation.",
          "No-code interface that lets the data team build loads and dashboards without IT.",
          "AI assistant (an agent with function calling over the API, inheriting RBAC and per-company scoping), presented to the executive board.",
        ],
        results: [
          "In production across 9 companies, 18+ dashboards each",
          "500M+ rows processed",
          "1,600+ tests in CI",
          "Working-capital dashboard saves ~2 person-days/month",
        ],
        stack: ["NestJS", "Next.js", "PostgreSQL", "BullMQ", "Redis", "Turborepo", "TypeScript"],
      },
      {
        id: "argos",
        name: "Argos CRM",
        tag: "Offline-first web and mobile CRM",
        problem:
          "150+ field sales reps and managers needed accounts, opportunities, proposals and simulations even without connectivity, and credit approval took days.",
        actions: [
          "Full stack developer supporting the architecture; owner of BI, integrations and DevOps.",
          "Expo/React Native app for web, Android and iOS with offline mode.",
          "Automated credit flow with ORION and ERP integrations in AdvPL and TLPP.",
        ],
        results: [
          "Credit approval: from days to hours",
          "Quotes and simulations: from hours to minutes",
          "Funnel and pipeline dashboards guiding sales management",
        ],
        stack: ["Node.js", "Express", "TypeORM", "SQL Server", "Expo", "React Native"],
      },
      {
        id: "infra",
        name: "Infrastructure and DevOps",
        tag: "Cloud, CI/CD and cost",
        problem:
          "Systems ran on local machines with no deployment pipeline, slow screens and a cloud bill too high for the size of the operation.",
        actions: [
          "Moved the systems to Azure, an initiative that had not succeeded before, and built CI/CD with GitHub Actions from scratch.",
          "Led the migration from Azure to Linux servers at a local cloud provider.",
          "Redis caching, queues and SQL tuning; security fixes following OWASP practices.",
        ],
        results: [
          "~84% lower cost: ~BRL 25k → ~BRL 4k/month",
          "Deployments from ~16 to 2–3 min",
          "Dashboards from 1+ min to seconds",
        ],
        stack: ["Azure", "Linux", "Docker", "Nginx", "GitHub Actions", "Grafana", "Redis"],
      },
    ],
  },
  experience: {
    kicker: "Experience",
    title: "Career",
    jobs: [
      {
        company: "Minas Verde John Deere",
        role: "Full Stack Software Engineer",
        period: "Dec 2024 – Present",
        location: "Lavras, Brazil",
        summary:
          "Built the software and data engineering functions from scratch for a group with 9 companies, 48 branches and ~650 employees. I lead data and AI engineering and own infrastructure and DevOps for every system.",
        highlights: [
          "ORION, Minerva/Data Hub, Argos CRM and the infrastructure migration (see the case studies above).",
          "Iris (HR) and Argos Irrigation: designed the modular architecture, started the projects and mentored the developers.",
          "Budgets and KPIs: Python/FastAPI API with a Next.js frontend.",
          "Database backup system in .NET 10: retention from 7 to 30 days, with monthly restore tests.",
        ],
        stack: ["Node.js", "NestJS", "Next.js", "React", "SQL Server", "PostgreSQL", "Python", ".NET", "Azure"],
      },
      {
        company: "Uai Code",
        role: "Full Stack Developer",
        period: "Oct 2023 – Jan 2025",
        location: "Remote",
        summary:
          "Web and mobile systems for clients: the Gestor Uai ERP (finance, inventory and invoicing) and the Uai Drive transportation and delivery platform.",
        highlights: ["CI/CD and deployments on Azure and Docker."],
        stack: [".NET (C#)", "Angular", "Node.js", "TypeScript", "React"],
      },
      {
        company: "Ravaneda Consultoria e Tecnologia",
        role: "Web Developer",
        period: "Jun 2023 – Feb 2024",
        location: "Remote",
        summary: "Full stack development with .NET and Angular: REST APIs and high-performance interfaces.",
        highlights: [],
        stack: [".NET", "Angular", "Node.js", "TypeORM", "PostgreSQL"],
      },
      {
        company: "Obra Prima",
        role: "Full Stack Developer",
        period: "May 2022 – Nov 2022",
        location: "Remote",
        summary: "Customer portal and the .NET APIs behind it.",
        highlights: [],
        stack: ["ASP.NET MVC", "C#", "SQL Server"],
      },
      {
        company: "TI Moderna",
        role: "Full Stack Developer",
        period: "Jun 2021 – Apr 2022",
        location: "Remote",
        summary: "Web development and software testing for multiple clients.",
        highlights: [],
        stack: ["React", "Next.js", "Node.js", "PHP", "CodeIgniter"],
      },
    ],
    educationTitle: "Education",
    education: [
      { title: "B.Sc. in Computer Science", institution: "Unincor", period: "2022 – 2025" },
      { title: "TOTVS Protheus development (advanced AdvPL and TLPP)", institution: "TOTVS", period: "Courses" },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Tools I ship with",
    subtitle: "Split between what I use every day and what I have used on projects.",
    coreLabel: "Daily",
    alsoLabel: "Also",
    groups: [
      {
        title: "Backend",
        core: ["Node.js", "TypeScript", "NestJS", "Express", ".NET (C#)"],
        also: ["Fastify", "Python", "FastAPI", "Prisma", "TypeORM", "BullMQ", "RabbitMQ", "Kafka", "Socket.IO"],
      },
      {
        title: "Frontend and mobile",
        core: ["React", "Next.js", "MUI", "Angular"],
        also: ["React Native", "Expo", "shadcn/ui", "Tailwind CSS", "TanStack Query", "Zustand", "Redux Toolkit", "ECharts"],
      },
      {
        title: "Data",
        core: ["SQL Server", "PostgreSQL", "Redis"],
        also: ["MySQL", "MongoDB", "Medallion pipeline", "Dagster", "ETL/ELT", "TOTVS Protheus (AdvPL, TLPP)"],
      },
      {
        title: "Cloud and DevOps",
        core: ["Azure", "Linux", "Docker", "GitHub Actions", "Nginx"],
        also: ["Kubernetes", "Azure DevOps", "Grafana", "Vercel", "Turborepo"],
      },
      {
        title: "Quality and architecture",
        core: ["Clean Architecture", "DDD", "SOLID", "Vitest", "Jest"],
        also: ["Playwright", "TDD", "OWASP", "RBAC", "ADRs"],
      },
      {
        title: "Applied AI",
        core: ["Agents", "Function calling", "RAG", "Embeddings"],
        also: ["OpenAI, Anthropic and Google APIs", "Claude Code", "Cursor", "MCP"],
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk",
    subtitle: "I am open to remote opportunities. Pick the channel you prefer or leave a message.",
    channels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp" },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Message sent. Thank you! I will get back to you soon.",
      errors: {
        name: "Enter your name (2 to 80 characters).",
        email: "Enter a valid email address.",
        message: "Write a message between 10 and 2,000 characters.",
        rateLimited: "Too many messages in a short time. Please try again in a few minutes.",
        unavailable: "Sending is unavailable right now. Email jonasnoliveirabr@gmail.com instead.",
        generic: "Could not send your message. Try again or use the email link.",
      },
    },
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, TypeScript and Tailwind CSS.",
  },
  cv: {
    back: "Back to portfolio",
    print: "Print / save as PDF",
    downloadPdf: "Download PDF",
    summaryTitle: "Summary",
    summary:
      "Full Stack Software Engineer with 5+ years of experience building systems that cut costs, speed up operations and give leadership visibility into the business. At Minas Verde Group (9 companies, ~650 employees), I built the software and data engineering functions, own the enterprise process platform, single-handedly built the BI platform used by executives and led the infrastructure migration that cut costs by ~84%.",
    resultsTitle: "Key results",
    results: [
      "Cut infrastructure costs by ~84% (~BRL 25k → ~BRL 4k/month) by migrating all systems from Azure to Linux servers at a local cloud provider.",
      "~5,000 requests per month from weeks to minutes on the process platform used by ~650 employees across 9 companies.",
      "Single-handedly delivered the data and BI platform in production across 9 companies; the working-capital dashboard saves ~2 person-days per month.",
      "Credit approval from days to hours by integrating the sales CRM (150+ users) with the process platform.",
      "Deployments from ~16 to 2–3 minutes and dashboards from over 1 minute to seconds.",
    ],
    experienceTitle: "Experience",
    educationTitle: "Education",
    skillsTitle: "Skills",
    languagesTitle: "Languages",
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Advanced" },
    ],
    location: "Lavras, Brazil (open to remote)",
  },
};
