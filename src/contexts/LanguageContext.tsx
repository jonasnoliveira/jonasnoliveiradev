"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'pt' | 'en';

type Translations = {
    header: {
        about: string;
        experience: string;
        projects: string;
        technologies: string;
        contact: string;
    };
    hero: {
        greeting: string;
        role: string;
        description: string;
        cta: string;
    };
    about: {
        title: string;
        p1: ReactNode;
        p2: ReactNode;
        p3: ReactNode;
    };
    experience: {
        title: string;
        subtitle: string;
        present: string;
        items: {
            role: string;
            company: string;
            description: string;
            period: string;
            location: string;
            highlights?: string[];
        }[];
    };
    projects: {
        title: string;
        subtitle: string;
        items: {
            name: string;
            tag: string;
            description: string;
            impact: string[];
            stack: string[];
        }[];
    };
    technologies: {
        title: string;
        subtitle: string;
        categories: {
            backend: string;
            frontend: string;
            database: string;
            quality: string;
        };
    };
    contact: {
        title: string;
        subtitle: string;
        whatsapp: string;
        email: string;
        location: string;
        locationValue: string;
        form: {
            name: string;
            namePlaceholder: string;
            phone: string;
            phonePlaceholder: string;
            email: string;
            emailPlaceholder: string;
            subject: string;
            subjectPlaceholder: string;
            message: string;
            messagePlaceholder: string;
            send: string;
            sending: string;
        };
        errors: {
            nameRequired: string;
            phoneRequired: string;
            emailRequired: string;
            emailInvalid: string;
            subjectRequired: string;
            messageRequired: string;
        };
    };
    footer: {
        rights: string;
    };
    cv: {
        title: string;
        role: string;
        location: string;
        contact: {
            phone: string;
            email: string;
            linkedin: string;
            github: string;
            website: string;
        };
        summary: {
            title: string;
            content: string;
        };
        experience: {
            title: string;
        };
        education: {
            title: string;
            items: {
                degree: string;
                institution: string;
                period: string;
            }[];
        };
        skills: {
            title: string;
            techs: string[];
        };
        languages: {
            title: string;
            items: {
                name: string;
                level: string;
            }[];
        };
        download: string;
        backToPortfolio: string;
    };
};

const translations: Record<Language, Translations> = {
    pt: {
        header: {
            about: "Sobre",
            experience: "Experiência",
            projects: "Projetos",
            technologies: "Tecnologias",
            contact: "Contato",
        },
        hero: {
            greeting: "Olá, eu sou Jonas Oliveira",
            role: "Engenheiro de Software Full Stack",
            description: "Engenheiro de Software Full Stack. Crio sistemas que cortam custo, aceleram processos e dão visibilidade ao negócio, de APIs e dados a interfaces web e mobile, com IA aplicada.",
            cta: "Saber mais",
        },
        about: {
            title: "Sobre mim",
            p1: <>Sou <span className="text-primary font-semibold">Engenheiro de Software Full Stack</span> com mais de 5 anos de experiência. No Grupo Minas Verde (concessionária John Deere, 9 empresas e ~650 colaboradores), estruturei do zero as áreas de desenvolvimento e de dados, <strong>reduzi em cerca de 84% o custo de infraestrutura</strong> e entreguei as plataformas de processos e de BI usadas pela diretoria.</>,
            p2: <>Trabalho de ponta a ponta com <strong>TypeScript, Node.js, NestJS, Next.js, React, Angular, React Native, .NET e Python</strong>, bancos SQL Server e PostgreSQL, Docker, Kubernetes, Azure e CI/CD. Também aplico IA em produto (agentes, function calling) e uso desenvolvimento assistido por IA no dia a dia (Claude Code, Cursor e MCP).</>,
            p3: "Gosto de trabalhar perto das áreas de negócio: entender o problema, desenhar a arquitetura e entregar algo que mude a rotina das pessoas.",
        },
        experience: {
            title: "Minha Jornada",
            subtitle: "Resultados entregues em sistemas reais, do levantamento de requisitos à produção.",
            present: "Atual",
            items: [
                {
                    role: "Engenheiro de Software Full Stack",
                    company: "Minas Verde John Deere",
                    description: "Concessionária John Deere e grupo com 9 empresas, 48 filiais e ~650 colaboradores. Estruturei do zero as áreas de desenvolvimento e de dados e atendo comercial, financeiro, controladoria, RH, compras, projetos e processos.",
                    period: "Dez 2024 - Atual",
                    location: "Lavras, Minas Gerais, Brasil",
                    highlights: [
                        "ORION: responsável técnico pela plataforma de processos do grupo; ~5 mil solicitações por mês de semanas para horas e 22 integrações com o ERP Protheus.",
                        "Minerva e Data Hub: plataforma de dados e BI feita sozinho, em produção nas 9 empresas, com assistente de IA apresentado à diretoria.",
                        "Argos CRM: BI, integrações e DevOps do CRM web e mobile (offline) usado por 150+ vendedores; crédito de dias para horas.",
                        "Infraestrutura: levei os sistemas para a Azure, implantei CI/CD (deploy de ~16 para 2–3 min) e migrei para servidores Linux, cortando ~84% do custo.",
                    ],
                },
                {
                    role: "Desenvolvedor Full Stack",
                    company: "Uai Code",
                    description: "Sistemas web e mobile para clientes com .NET (C#), Angular, Node.js, TypeScript e React: o ERP Gestor Uai (financeiro, estoque e notas fiscais) e a plataforma de transporte e entregas Uai Drive. CI/CD e deploys em Azure e Docker.",
                    period: "Out 2023 - Jan 2025",
                    location: "Minas Gerais, Brasil (Remoto)",
                },
                {
                    role: "Desenvolvedor Web",
                    company: "Ravaneda Consultoria e Tecnologia",
                    description: "Desenvolvimento full stack com .NET e Angular (e Node.js, TypeORM e PostgreSQL): APIs REST seguras e interfaces de alto desempenho, em time ágil (Scrum e Kanban).",
                    period: "Jun 2023 - Fev 2024",
                    location: "Curitiba, Paraná, Brasil (Remoto)",
                },
                {
                    role: "Desenvolvedor Full Stack",
                    company: "Obra Prima",
                    description: "Portal do cliente e APIs em .NET (ASP.NET MVC, C# e SQL Server): novas funcionalidades, correções e otimizações, em time ágil.",
                    period: "Mai 2022 - Nov 2022",
                    location: "Curitiba, Paraná, Brasil (Remoto)",
                },
                {
                    role: "Desenvolvedor Full Stack",
                    company: "TI Moderna",
                    description: "Desenvolvimento web (React, Next.js, Node.js e PHP/CodeIgniter) e testes de sistemas para diferentes clientes.",
                    period: "Jun 2021 - Abr 2022",
                    location: "Minas Gerais, Brasil (Remoto)",
                },
            ]
        },
        projects: {
            title: "Projetos em Destaque",
            subtitle: "Sistemas em produção que mudaram a rotina das áreas de negócio.",
            items: [
                {
                    name: "ORION",
                    tag: "Plataforma de processos",
                    description: "Plataforma corporativa que digitalizou solicitações entre áreas, não conformidades, documentos, treinamentos, compras e RH, substituindo Fluig, planilhas e pedidos por e-mail.",
                    impact: ["~5 mil solicitações/mês de semanas para horas", "Admissão digital de dias para minutos", "22 integrações com o ERP Protheus"],
                    stack: ["Node.js", "TypeScript", "SQL Server", "Next.js", "React", "MUI", "Socket.IO"],
                },
                {
                    name: "Minerva e Data Hub",
                    tag: "Dados, BI e IA",
                    description: "Plataforma de dados e BI que transforma os dados do ERP em indicadores para diretoria e controladoria, com arquitetura medalhão e assistente de IA com function calling.",
                    impact: ["Em produção nas 9 empresas do grupo", "500+ milhões de linhas processadas", "Painel de capital de giro poupa ~2 dias/mês"],
                    stack: ["NestJS", "Next.js", "PostgreSQL", "BullMQ", "Redis", "Turborepo", "IA (agentes)"],
                },
                {
                    name: "Argos CRM",
                    tag: "CRM web e mobile",
                    description: "CRM comercial web e mobile, com funcionamento offline em campo, para carteira, oportunidades, propostas e simulações.",
                    impact: ["150+ vendedores e gestores", "Crédito de dias para horas", "Simulações de horas para minutos"],
                    stack: ["Node.js", "Expo", "React Native", "SQL Server", "AdvPL/TLPP"],
                },
                {
                    name: "Infraestrutura e DevOps",
                    tag: "Cloud e custo",
                    description: "Migração dos sistemas para a Azure, CI/CD do zero e depois a migração para servidores Linux em provedor nacional.",
                    impact: ["~84% de redução de custo (R$ 25 mil → R$ 4 mil/mês)", "Deploy de ~16 para 2–3 minutos", "Dashboards de +1 min para segundos"],
                    stack: ["Azure", "Linux", "Docker", "Nginx", "GitHub Actions", "Grafana"],
                },
            ]
        },
        technologies: {
            title: "Stack Tecnológico",
            subtitle: "Ferramentas e tecnologias que utilizo para transformar ideias em realidade.",
            categories: {
                backend: "Backend & Cloud",
                frontend: "Frontend & Mobile",
                database: "Dados & Mensageria",
                quality: "Qualidade, DevOps & IA",
            }
        },
        contact: {
            title: "Entre em Contato",
            subtitle: "Vamos construir algo incrível juntos. Envie uma mensagem!",
            whatsapp: "WhatsApp",
            email: "Email",
            location: "Localização",
            locationValue: "Lavras, MG, Brasil (disponível para remoto)",
            form: {
                name: "Nome",
                namePlaceholder: "Seu nome",
                phone: "Telefone",
                phonePlaceholder: "(00) 00000-0000",
                email: "Email",
                emailPlaceholder: "seu@email.com",
                subject: "Assunto",
                subjectPlaceholder: "Sobre o que vamos falar?",
                message: "Mensagem",
                messagePlaceholder: "Conte-me mais sobre o seu projeto...",
                send: "Enviar Mensagem",
                sending: "Enviando...",
            },
            errors: {
                nameRequired: "Nome é obrigatório",
                phoneRequired: "Número é obrigatório",
                emailRequired: "Email é obrigatório",
                emailInvalid: "Email inválido",
                subjectRequired: "Assunto é obrigatório",
                messageRequired: "Mensagem é obrigatória",
            }
        },
        footer: {
            rights: "Todos os direitos reservados.",
        },
        cv: {
            title: "Currículo",
            role: "Engenheiro de Software Full Stack",
            location: "Lavras, MG, Brasil",
            contact: {
                phone: "+55 (35) 99974-6431",
                email: "jonasnoliveirabr@gmail.com",
                linkedin: "linkedin.com/in/jonasdev",
                github: "github.com/jonasnoliveira",
                website: "www.jonasdev.com.br"
            },
            summary: {
                title: "Resumo Profissional",
                content: "Engenheiro de Software Full Stack com mais de 5 anos de experiência criando sistemas que reduzem custo, aceleram processos e dão visibilidade ao negócio. Estruturei as áreas de desenvolvimento e de dados de um grupo com 9 empresas, conduzi a migração que cortou ~84% do custo de infraestrutura e entreguei as plataformas de processos e de BI usadas pela diretoria. Aplico IA em produto e no desenvolvimento."
            },
            experience: {
                title: "Experiência Profissional"
            },
            education: {
                title: "Formação Acadêmica",
                items: [
                    {
                        degree: "Ciência da Computação",
                        institution: "Unincor",
                        period: "2022 - 2025"
                    }
                ]
            },
            skills: {
                title: "Competências",
                techs: [
                    "TypeScript", "Node.js", "NestJS", "Next.js", "React", "Angular",
                    "React Native", ".NET (C#)", "Python", "SQL Server", "PostgreSQL",
                    "Redis", "Docker", "Kubernetes", "Azure", "CI/CD", "IA aplicada"
                ]
            },
            languages: {
                title: "Idiomas",
                items: [
                    { name: "Português", level: "Nativo" },
                    { name: "Inglês", level: "Avançado" }
                ]
            },
            download: "Baixar PDF",
            backToPortfolio: "Voltar ao Portfolio"
        },
    },
    en: {
        header: {
            about: "About",
            experience: "Experience",
            projects: "Projects",
            technologies: "Technologies",
            contact: "Contact",
        },
        hero: {
            greeting: "Hello, I'm Jonas Oliveira",
            role: "Full Stack Software Engineer",
            description: "Full Stack Software Engineer. I build systems that cut costs, speed up operations and give the business visibility, from APIs and data to web and mobile apps, with applied AI.",
            cta: "Learn more",
        },
        about: {
            title: "About me",
            p1: <>I am a <span className="text-primary font-semibold">Full Stack Software Engineer</span> with 5+ years of experience. At Minas Verde Group (a John Deere dealership group with 9 companies and ~650 employees), I built the software development and data areas from scratch, <strong>cut infrastructure costs by about 84%</strong> and delivered the process and BI platforms used by the executive board.</>,
            p2: <>I work end to end with <strong>TypeScript, Node.js, NestJS, Next.js, React, Angular, React Native, .NET and Python</strong>, SQL Server and PostgreSQL, Docker, Kubernetes, Azure and CI/CD. I also build AI into products (agents, function calling) and use AI-assisted development every day (Claude Code, Cursor and MCP).</>,
            p3: "I like working close to the business: understanding the problem, designing the architecture and shipping something that changes how people work.",
        },
        experience: {
            title: "My Journey",
            subtitle: "Results delivered on real systems, from requirements to production.",
            present: "Present",
            items: [
                {
                    role: "Full Stack Software Engineer",
                    company: "Minas Verde John Deere",
                    description: "John Deere dealership group with 9 companies, 48 branches and ~650 employees. I built the software development and data areas from scratch and serve sales, finance, controlling, HR, purchasing, projects and operations.",
                    period: "Dec 2024 - Present",
                    location: "Lavras, Minas Gerais, Brazil",
                    highlights: [
                        "ORION: technical owner of the group's process platform; ~5,000 requests per month from weeks to hours and 22 integrations with the Protheus ERP.",
                        "Minerva and Data Hub: data and BI platform built solo, live in all 9 companies, with an AI assistant presented to the board.",
                        "Argos CRM: BI, integrations and DevOps for the web and mobile (offline) CRM used by 150+ salespeople; credit approval from days to hours.",
                        "Infrastructure: moved systems to Azure, built CI/CD (deploys from ~16 to 2–3 min) and migrated to Linux servers, cutting costs by ~84%.",
                    ],
                },
                {
                    role: "Full Stack Developer",
                    company: "Uai Code",
                    description: "Web and mobile systems for clients with .NET (C#), Angular, Node.js, TypeScript and React: the Gestor Uai ERP (finance, inventory and invoicing) and the Uai Drive ride and delivery platform. CI/CD and deployments on Azure and Docker.",
                    period: "Oct 2023 - Jan 2025",
                    location: "Minas Gerais, Brazil (Remote)",
                },
                {
                    role: "Web Developer",
                    company: "Ravaneda Consultoria e Tecnologia",
                    description: "Full stack development with .NET and Angular (plus Node.js, TypeORM and PostgreSQL): secure REST APIs and high-performance interfaces in an agile team (Scrum and Kanban).",
                    period: "Jun 2023 - Feb 2024",
                    location: "Curitiba, Paraná, Brazil (Remote)",
                },
                {
                    role: "Full Stack Developer",
                    company: "Obra Prima",
                    description: "Customer portal and .NET APIs (ASP.NET MVC, C# and SQL Server): new features, fixes and optimizations in an agile team.",
                    period: "May 2022 - Nov 2022",
                    location: "Curitiba, Paraná, Brazil (Remote)",
                },
                {
                    role: "Full Stack Developer",
                    company: "TI Moderna",
                    description: "Web development (React, Next.js, Node.js and PHP/CodeIgniter) and software testing for multiple clients.",
                    period: "Jun 2021 - Apr 2022",
                    location: "Minas Gerais, Brazil (Remote)",
                },
            ]
        },
        projects: {
            title: "Featured Projects",
            subtitle: "Production systems that changed how business teams work.",
            items: [
                {
                    name: "ORION",
                    tag: "Process platform",
                    description: "Enterprise platform that digitized cross-team requests, non-conformities, documents, training, purchasing and HR, replacing Fluig, spreadsheets and email requests.",
                    impact: ["~5,000 requests/month from weeks to hours", "Digital onboarding from days to minutes", "22 integrations with the Protheus ERP"],
                    stack: ["Node.js", "TypeScript", "SQL Server", "Next.js", "React", "MUI", "Socket.IO"],
                },
                {
                    name: "Minerva and Data Hub",
                    tag: "Data, BI and AI",
                    description: "Data and BI platform that turns ERP data into metrics for leadership and controlling, with a medallion architecture and an AI assistant using function calling.",
                    impact: ["Live in all 9 group companies", "500M+ rows processed", "Working capital dashboard saves ~2 days/month"],
                    stack: ["NestJS", "Next.js", "PostgreSQL", "BullMQ", "Redis", "Turborepo", "AI agents"],
                },
                {
                    name: "Argos CRM",
                    tag: "Web and mobile CRM",
                    description: "Web and mobile sales CRM, working offline in the field, for portfolio, opportunities, proposals and simulations.",
                    impact: ["150+ salespeople and managers", "Credit approval from days to hours", "Simulations from hours to minutes"],
                    stack: ["Node.js", "Expo", "React Native", "SQL Server", "AdvPL/TLPP"],
                },
                {
                    name: "Infrastructure and DevOps",
                    tag: "Cloud and cost",
                    description: "Moved company systems to Azure, built CI/CD from scratch and later migrated to Linux servers at a local provider.",
                    impact: ["~84% cost reduction (R$25k → R$4k/month)", "Deploys from ~16 to 2–3 minutes", "Dashboards from 1+ min to seconds"],
                    stack: ["Azure", "Linux", "Docker", "Nginx", "GitHub Actions", "Grafana"],
                },
            ]
        },
        technologies: {
            title: "Tech Stack",
            subtitle: "Tools and technologies I use to turn ideas into reality.",
            categories: {
                backend: "Backend & Cloud",
                frontend: "Frontend & Mobile",
                database: "Data & Messaging",
                quality: "Quality, DevOps & AI",
            }
        },
        contact: {
            title: "Get in Touch",
            subtitle: "Let's build something amazing together. Send a message!",
            whatsapp: "WhatsApp",
            email: "Email",
            location: "Location",
            locationValue: "Lavras, MG, Brazil (open to remote)",
            form: {
                name: "Name",
                namePlaceholder: "Your name",
                phone: "Phone",
                phonePlaceholder: "(00) 00000-0000",
                email: "Email",
                emailPlaceholder: "your@email.com",
                subject: "Subject",
                subjectPlaceholder: "What are we talking about?",
                message: "Message",
                messagePlaceholder: "Tell me more about your project...",
                send: "Send Message",
                sending: "Sending...",
            },
            errors: {
                nameRequired: "Name is required",
                phoneRequired: "Phone is required",
                emailRequired: "Email is required",
                emailInvalid: "Invalid email",
                subjectRequired: "Subject is required",
                messageRequired: "Message is required",
            }
        },
        footer: {
            rights: "All rights reserved.",
        },
        cv: {
            title: "Curriculum Vitae",
            role: "Full Stack Software Engineer",
            location: "Lavras, MG, Brazil",
            contact: {
                phone: "+55 (35) 99974-6431",
                email: "jonasnoliveirabr@gmail.com",
                linkedin: "linkedin.com/in/jonasdev",
                github: "github.com/jonasnoliveira",
                website: "www.jonasdev.com.br"
            },
            summary: {
                title: "Professional Summary",
                content: "Full Stack Software Engineer with 5+ years of experience building systems that cut costs, speed up operations and give the business visibility. Built the development and data areas of a 9-company group, led the migration that cut infrastructure costs by ~84% and delivered the process and BI platforms used by leadership. I apply AI in products and in development."
            },
            experience: {
                title: "Professional Experience"
            },
            education: {
                title: "Education",
                items: [
                    {
                        degree: "Computer Science",
                        institution: "Unincor",
                        period: "2022 - 2025"
                    }
                ]
            },
            skills: {
                title: "Skills",
                techs: [
                    "TypeScript", "Node.js", "NestJS", "Next.js", "React", "Angular",
                    "React Native", ".NET (C#)", "Python", "SQL Server", "PostgreSQL",
                    "Redis", "Docker", "Kubernetes", "Azure", "CI/CD", "Applied AI"
                ]
            },
            languages: {
                title: "Languages",
                items: [
                    { name: "Portuguese", level: "Native" },
                    { name: "English", level: "Advanced" }
                ]
            },
            download: "Download PDF",
            backToPortfolio: "Back to Portfolio"
        }
    },
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguageState] = useState<Language>('pt');

    useEffect(() => {
        // Check local storage first
        const savedLanguage = localStorage.getItem('language') as Language;
        if (savedLanguage) {
            setLanguageState(savedLanguage);
        } else {
            // Create auto detection based on browser language
            const browserLang = navigator.language.toLowerCase();
            if (browserLang.startsWith('pt')) {
                setLanguageState('pt');
            } else {
                setLanguageState('en');
            }
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
