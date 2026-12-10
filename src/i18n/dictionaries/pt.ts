import type { Dictionary } from "../types";

export const pt: Dictionary = {
  meta: {
    title: "Jonas Oliveira · Engenheiro de Software Full Stack",
    description:
      "Engenheiro de Software Full Stack (Node.js, TypeScript, React, Next.js, NestJS, .NET). +5 anos construindo sistemas que cortam custo e transformam semanas de processo em minutos. Aberto a remoto.",
    cvTitle: "Currículo · Jonas Oliveira",
    cvDescription:
      "Currículo de Jonas Oliveira, Engenheiro de Software Full Stack: experiência, resultados, formação e competências técnicas.",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    toggleTheme: "Alternar tema claro/escuro",
    switchLanguage: "Idioma",
    mainNav: "Navegação principal",
  },
  nav: {
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    stack: "Stack",
    contact: "Contato",
    cv: "Currículo",
  },
  hero: {
    availability: "Aberto a oportunidades remotas",
    eyebrow: "Engenheiro de Software Full Stack · Lavras, MG",
    title: "Sistemas que cortam custo e transformam semanas de processo em minutos.",
    lead: "Mais de 5 anos entregando de ponta a ponta com Node.js, TypeScript, React, Next.js, NestJS e .NET. No Grupo Minas Verde (John Deere), estruturei do zero as áreas de desenvolvimento e de dados de 9 empresas e ~650 colaboradores.",
    primaryCta: "Fale comigo",
    downloadCv: "Baixar CV (PDF)",
    metrics: [
      { value: "−84%", label: "custo de infraestrutura", detail: "de ~R$ 25 mil para ~R$ 4 mil por mês" },
      { value: "16 → 2–3 min", label: "tempo de deploy", detail: "CI/CD com GitHub Actions implantado do zero" },
      { value: "5 mil/mês", label: "solicitações de semanas para minutos", detail: "na plataforma de processos ORION" },
    ],
  },
  about: {
    kicker: "Sobre",
    title: "Engenharia perto do negócio, do requisito à produção.",
    paragraphs: [
      "Sou Engenheiro de Software Full Stack desde 2021. No Grupo Minas Verde, concessionária John Deere com 9 empresas, 48 filiais e ~650 colaboradores, estruturei do zero as áreas de desenvolvimento de software e de engenharia de dados. Hoje lidero engenharia de dados e IA, defino arquitetura e padrões e oriento desenvolvedores e o time de dados.",
      "Trabalho junto das áreas comercial, financeira, controladoria, RH e compras: entendo o problema, desenho a arquitetura e entrego algo que muda a rotina das pessoas. Também aplico IA em produto (agentes com function calling, RAG e embeddings) e uso desenvolvimento assistido por IA no dia a dia.",
    ],
    facts: [
      { label: "Base", value: "Lavras, MG · aberto a remoto" },
      { label: "Experiência", value: "+5 anos (desde 2021)" },
      { label: "Formação", value: "Ciência da Computação · Unincor" },
      { label: "Idiomas", value: "Português nativo · Inglês avançado" },
    ],
  },
  projects: {
    kicker: "Projetos",
    title: "Cases em produção",
    subtitle: "Sistemas internos do Grupo Minas Verde. Problema, o que fiz, resultado e stack.",
    privateNote: "Projetos corporativos privados: sem repositórios públicos nem dados internos.",
    labels: { problem: "Problema", actions: "O que fiz", results: "Resultado", stack: "Stack" },
    items: [
      {
        id: "orion",
        name: "ORION",
        tag: "Plataforma de processos",
        problem:
          "Solicitações entre áreas, não conformidades, admissões e compras corriam em Fluig, planilhas, papel, e-mail e Teams, com prazos de semanas e redigitação manual no ERP.",
        actions: [
          "Responsável técnico e principal desenvolvedor (~76% de 2.800+ commits): defini a arquitetura e liderei outros desenvolvedores.",
          "API com 570+ endpoints e front com 150+ telas, tempo real com Socket.IO, jobs com lock distribuído e auditoria.",
          "22 integrações com o ERP TOTVS Protheus.",
        ],
        results: [
          "~5 mil solicitações/mês: de semanas para minutos",
          "Não conformidades: de meses para até 72 h",
          "Admissão digital: de dias para minutos",
          "~2 h/dia de redigitação eliminadas",
        ],
        stack: ["Node.js", "TypeScript", "Express", "TypeORM", "SQL Server", "Next.js", "React", "MUI", "Socket.IO"],
      },
      {
        id: "minerva",
        name: "Minerva e Data Hub",
        tag: "Dados, BI e IA",
        problem:
          "Diretoria e controladoria dependiam de planilhas, de um BI anterior e de relatórios avulsos, sem indicadores padronizados entre as 9 empresas.",
        actions: [
          "Idealizei, arquitetei e desenvolvi sozinho a plataforma: monorepo TypeScript com pipeline medalhão, linhagem e reconciliação.",
          "Interface sem código para o time de dados criar cargas e painéis sem depender de TI.",
          "Assistente de IA (agente com function calling sobre a API, herdando RBAC e escopo por empresa), apresentado à diretoria.",
        ],
        results: [
          "Em produção nas 9 empresas, 18+ dashboards cada",
          "500M+ linhas processadas",
          "1.600+ testes no CI",
          "Painel de capital de giro poupa ~2 dias/mês",
        ],
        stack: ["NestJS", "Next.js", "PostgreSQL", "BullMQ", "Redis", "Turborepo", "TypeScript"],
      },
      {
        id: "argos",
        name: "Argos CRM",
        tag: "CRM web e mobile offline",
        problem:
          "150+ vendedores e gestores em campo precisavam de carteira, oportunidades, propostas e simulações, inclusive sem conexão, e a análise de crédito levava dias.",
        actions: [
          "Desenvolvedor full stack com apoio à arquitetura; responsável por BI, integrações e DevOps.",
          "App Expo/React Native para web, Android e iOS com modo offline.",
          "Fluxo de crédito automatizado com o ORION e integrações com o Protheus em AdvPL e TLPP.",
        ],
        results: [
          "Crédito: de dias para horas",
          "Simulações e propostas: de horas para minutos",
          "Painéis de funil e carteira orientando a gestão comercial",
        ],
        stack: ["Node.js", "Express", "TypeORM", "SQL Server", "Expo", "React Native"],
      },
      {
        id: "infra",
        name: "Infraestrutura e DevOps",
        tag: "Cloud, CI/CD e custo",
        problem:
          "Sistemas rodavam em máquinas locais, sem pipeline de deploy, com telas lentas e um custo de nuvem alto para o porte da operação.",
        actions: [
          "Levei os sistemas para a Azure, iniciativa que não havia avançado antes, e implantei CI/CD com GitHub Actions do zero.",
          "Conduzi a migração da Azure para servidores Linux em provedor nacional.",
          "Cache em Redis, filas e otimização de SQL; correções de segurança com práticas OWASP.",
        ],
        results: [
          "~84% menos custo: ~R$ 25 mil → ~R$ 4 mil/mês",
          "Deploy de ~16 para 2–3 min",
          "Dashboards de +1 min para segundos",
        ],
        stack: ["Azure", "Linux", "Docker", "Nginx", "GitHub Actions", "Grafana", "Redis"],
      },
    ],
  },
  experience: {
    kicker: "Experiência",
    title: "Trajetória",
    jobs: [
      {
        company: "Minas Verde John Deere",
        role: "Engenheiro de Software Full Stack",
        period: "dez 2024 – atual",
        location: "Lavras, MG",
        summary:
          "Estruturei do zero as áreas de desenvolvimento e de dados de um grupo com 9 empresas, 48 filiais e ~650 colaboradores. Lidero engenharia de dados e IA e respondo pela infraestrutura e pelo DevOps de todos os sistemas.",
        highlights: [
          "ORION, Minerva/Data Hub, Argos CRM e migração de infraestrutura (veja os cases acima).",
          "Iris (RH) e Argos Irrigação: defini a arquitetura modular, iniciei os projetos e orientei os desenvolvedores.",
          "Orçamentos e Indicadores: API em Python/FastAPI e front em Next.js.",
          "Backup dos bancos em .NET 10: retenção de 7 para 30 dias e restauração testada todo mês.",
        ],
        stack: ["Node.js", "NestJS", "Next.js", "React", "SQL Server", "PostgreSQL", "Python", ".NET", "Azure"],
      },
      {
        company: "Uai Code",
        role: "Desenvolvedor Full Stack",
        period: "out 2023 – jan 2025",
        location: "Remoto",
        summary:
          "Sistemas web e mobile para clientes: o ERP Gestor Uai (financeiro, estoque e notas fiscais) e a plataforma de transporte e entregas Uai Drive.",
        highlights: ["CI/CD e deploys em Azure e Docker."],
        stack: [".NET (C#)", "Angular", "Node.js", "TypeScript", "React"],
      },
      {
        company: "Ravaneda Consultoria e Tecnologia",
        role: "Desenvolvedor Web",
        period: "jun 2023 – fev 2024",
        location: "Remoto",
        summary: "Desenvolvimento full stack com .NET e Angular: APIs REST e interfaces de alto desempenho.",
        highlights: [],
        stack: [".NET", "Angular", "Node.js", "TypeORM", "PostgreSQL"],
      },
      {
        company: "Obra Prima",
        role: "Desenvolvedor Full Stack",
        period: "mai 2022 – nov 2022",
        location: "Remoto",
        summary: "Portal do cliente e as APIs em .NET que o sustentam.",
        highlights: [],
        stack: ["ASP.NET MVC", "C#", "SQL Server"],
      },
      {
        company: "TI Moderna",
        role: "Desenvolvedor Full Stack",
        period: "jun 2021 – abr 2022",
        location: "Remoto",
        summary: "Desenvolvimento web e testes de sistemas para diferentes clientes.",
        highlights: [],
        stack: ["React", "Next.js", "Node.js", "PHP", "CodeIgniter"],
      },
    ],
    educationTitle: "Formação",
    education: [
      { title: "Bacharelado em Ciência da Computação", institution: "Unincor", period: "2022 – 2025" },
      { title: "Desenvolvimento TOTVS Protheus (AdvPL avançado e TLPP)", institution: "TOTVS", period: "Cursos" },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Ferramentas que uso para entregar",
    subtitle: "Separadas entre o que uso no dia a dia e o que já usei em projetos.",
    coreLabel: "Dia a dia",
    alsoLabel: "Também uso",
    groups: [
      {
        title: "Back-end",
        core: ["Node.js", "TypeScript", "NestJS", "Express", ".NET (C#)"],
        also: ["Fastify", "Python", "FastAPI", "Prisma", "TypeORM", "BullMQ", "RabbitMQ", "Kafka", "Socket.IO"],
      },
      {
        title: "Front-end e mobile",
        core: ["React", "Next.js", "MUI", "Angular"],
        also: ["React Native", "Expo", "shadcn/ui", "Tailwind CSS", "TanStack Query", "Zustand", "Redux Toolkit", "ECharts"],
      },
      {
        title: "Dados",
        core: ["SQL Server", "PostgreSQL", "Redis"],
        also: ["MySQL", "MongoDB", "Pipeline medalhão", "Dagster", "ETL/ELT", "TOTVS Protheus (AdvPL, TLPP)"],
      },
      {
        title: "Cloud e DevOps",
        core: ["Azure", "Linux", "Docker", "GitHub Actions", "Nginx"],
        also: ["Kubernetes", "Azure DevOps", "Grafana", "Vercel", "Turborepo"],
      },
      {
        title: "Qualidade e arquitetura",
        core: ["Clean Architecture", "DDD", "SOLID", "Vitest", "Jest"],
        also: ["Playwright", "TDD", "OWASP", "RBAC", "ADRs"],
      },
      {
        title: "IA aplicada",
        core: ["Agentes", "Function calling", "RAG", "Embeddings"],
        also: ["APIs OpenAI, Anthropic e Google", "Claude Code", "Cursor", "MCP"],
      },
    ],
  },
  contact: {
    kicker: "Contato",
    title: "Vamos conversar?",
    subtitle: "Estou aberto a oportunidades remotas. Escolha o canal que preferir ou deixe uma mensagem.",
    channels: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp" },
    form: {
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      submit: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada. Obrigado! Respondo em breve.",
      errors: {
        name: "Informe seu nome (2 a 80 caracteres).",
        email: "Informe um e-mail válido.",
        message: "Escreva uma mensagem de 10 a 2.000 caracteres.",
        rateLimited: "Muitas mensagens em pouco tempo. Tente novamente em alguns minutos.",
        unavailable: "O envio está indisponível agora. Escreva para jonasnoliveirabr@gmail.com.",
        generic: "Não foi possível enviar. Tente de novo ou use o e-mail ao lado.",
      },
    },
  },
  footer: {
    rights: "Todos os direitos reservados.",
    builtWith: "Feito com Next.js, TypeScript e Tailwind CSS.",
  },
  cv: {
    back: "Voltar ao portfólio",
    print: "Imprimir / salvar PDF",
    downloadPdf: "Baixar PDF",
    summaryTitle: "Resumo",
    summary:
      "Engenheiro de Software Full Stack com mais de 5 anos de experiência criando sistemas que reduzem custo, aceleram processos e dão visibilidade ao negócio. No Grupo Minas Verde (9 empresas, ~650 colaboradores), estruturei as áreas de desenvolvimento e de dados, sou responsável técnico pela plataforma corporativa de processos, desenvolvi sozinho a plataforma de BI usada pela diretoria e conduzi a migração de infraestrutura que cortou cerca de 84% do custo.",
    resultsTitle: "Resultados em destaque",
    results: [
      "Corte de ~84% no custo de infraestrutura (~R$ 25 mil → ~R$ 4 mil/mês) migrando os sistemas da Azure para servidores Linux em provedor nacional.",
      "~5 mil solicitações por mês de semanas para minutos na plataforma de processos usada por ~650 colaboradores de 9 empresas.",
      "Plataforma de dados e BI entregue sozinho, em produção nas 9 empresas; o painel de capital de giro poupa ~2 dias de trabalho por mês.",
      "Análise de crédito de dias para horas integrando o CRM comercial (150+ usuários) à plataforma de processos.",
      "Deploy de ~16 para 2–3 minutos e dashboards de mais de 1 minuto para segundos.",
    ],
    experienceTitle: "Experiência",
    educationTitle: "Formação",
    skillsTitle: "Competências",
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado" },
    ],
    location: "Lavras, MG · Brasil (disponível para remoto)",
  },
};
