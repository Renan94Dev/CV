import {
  BirthdayIcon,
  EmailIcon,
  GithubIcon,
  LinkIcon,
  LinkedInIcon,
  MapPinIcon,
  PhoneIcon,
  StatusIcon,
} from "@/components/Icons";
import {
  Course,
  Education,
  Experiences,
  HardSkill,
  Languages,
  SocialMedia,
  UserInfo,
} from "./types";

export const userInfo: UserInfo = {
  name: "Renan Odilon Pardal",
  profession: "Software Engineer | Full-Stack Engineer",
  urlPic: "/pic.jpg",
  resume:
    "Engenheiro de software com cerca de 9 anos de experiência no desenvolvimento de aplicações web e sistemas corporativos, com atuação full-stack e foco em backend. Experiência em TypeScript, JavaScript, Node.js, NestJS, React, Next.js, ASP.NET, bancos de dados relacionais e NoSQL, mensageria e AWS. Também venho aprofundando meus conhecimentos em Agentic AI, com foco em orquestração de agentes, integração entre LLMs, Tool Calling e automação de processos com APIs externas.",
    extraInfo: {
    email: {
      value: "rodilon10@gmail.com",
      icon: EmailIcon,
      href: "mailto:rodilon10@gmail.com",
    },
    phone: {
      value: "(17) 98192-9092",
      icon: PhoneIcon,
      href: "https://wa.me/5517981929092",
    },
    location: {
        value: "São José do Rio Preto/SP",
        icon: MapPinIcon,
      },
  },
};

export const socialMedia: SocialMedia = [
  {
    label: "linkedin.com/in/renan-odilon",
    link: "https://www.linkedin.com/in/renan-odilon",
    icon: LinkedInIcon,
  },
  {
    label: "github.com/Renan94Dev",
    link: "https://github.com/Renan94Dev",
    icon: GithubIcon,
  },
  {
    label: "portfólio",
    link: "https://renan-portfolio-omega.vercel.app/",
    icon: LinkIcon,
  },
];

export const hardSkill: HardSkill = [
  {
    category: "Back-end",
    items: ["Node.js", "NestJS", "ASP.NET", "PHP", "TypeScript", "JavaScript"],
  },
  {
    category: "Front-end e Mobile",
    items: ["React.js", "Next.js", "React Native", "Expo"],
  },
  {
    category: "Bancos de Dados",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"],
  },
  {
    category: "Arquitetura",
    items: [
      "Clean Architecture",
      "Hexagonal Architecture",
      "Domain-Driven Design (DDD)",
      "SOLID",
      "Clean Code",
    ],
  },
  {
    category: "DevOps e Infraestrutura",
    items: ["Docker", "AWS (ECS e EC2)", "CI/CD", "Git", "GitHub", "Bitbucket"],
  },
  {
    category: "Mensageria e Integrações",
    items: ["RabbitMQ", "APIs REST", "Integração entre sistemas"],
  },
  {
    category: "IA e Engenharia de Agentes",
    items: [
      "Agentic AI",
      "Integração com LLMs (OpenAI, Gemini, Claude, DeepSeek)",
      "Orquestração de agentes e modelos",
      "Sistemas multiagentes",
      "Tool Calling / Function Calling",
      "Engenharia de contexto",
    ],
  },
  {
    category: "Qualidade",
    items: [
      "Test-Driven Development (TDD)",
      "Testes unitários",
      "Revisão de código",
    ],
  },
  {
    category: "Metodologias",
    items: [
      "Scrum",
      "Kanban",
    ],
  },
];

export const languages: Languages = [
  {
    language: "Português (BR)",
    level: "Nativo",
  },
  {
    language: "Inglês",
    level: "Avançado",
    detail: "leitura técnica",
  },
];

export const experiences: Experiences = [
  {
    title: "Software Engineer",
    company: "Auto Avaliar",
    location: "Remoto",
    startDate: "fevereiro/2026",
    endDate: "dezembro/2026",
    description:
      "• Atuei na fase de concepção e arquitetura do novo produto da empresa, participando das decisões técnicas, estudos e desenho de diagramas da plataforma, com base em Clean Architecture.\n• Implementei features do SDK em desenvolvimento, incluindo um motor de renderização de SVG dinâmico.\n• Conduzi, em dupla com outro desenvolvedor, o estudo de mensageria, com bom resultado para as decisões de arquitetura do time.\n• Trabalho com Node.js e TypeScript, versionamento no Bitbucket e uso de Firebase.\n• Colaboração próxima com o time: Pull requests com pouco retrabalho e abertura para devolutivas técnicas.",
  },
  {
    title: "Software Engineer Pleno",
    company: "Konsi",
    location: "Remoto",
    startDate: "setembro/2023",
    endDate: "outubro/2025",
    description:
      "• Desenvolvimento e manutenção de APIs e do CRM da empresa com .NET MVC, Node.js, TypeScript e JavaScript.\n• Desenvolvimento de features que integravam um cron a uma API externa, processando cerca de 8.000 a 12.000 requisições por dia via RabbitMQ.\n• Criação de um simulador de crédito em tempo real com Next.js (BFF) e Server-Sent Events (SSE): à medida que as simulações chegavam via RabbitMQ, a tela era atualizada instantaneamente.\n• Desenvolvimento de grid de dados complexa em HTML/TailwindCSS, com sub-grids (componente sanfona), 2 timers por linha e até 400 linhas por página sem travar a interface, com cálculo de timers em Web Workers.\n• Modelagem e manutenção de dados em MongoDB e PostgreSQL.\n• Deploy e operação em AWS (ECS e EC2), com Docker e pipelines de CI/CD no GitHub.\n• Qualidade de software: testes unitários, revisão de código e monitoramento de erros com Sentry.\n• Investigação e correção de bugs, com atuação em times ágeis (Scrum e Kanban).",
  },
  {
    title: "Desenvolvedor Web Full-Stack Pleno",
    company: "Autônomo - Agência Pluz",
    location: "São José do Rio Preto/SP - Remoto",
    startDate: "fevereiro/2022",
    endDate: "janeiro/2025",
    description:
      "• Prestação de serviços de desenvolvimento web full-stack para clientes da agência, com foco em sites institucionais, landing pages e lojas de e-commerce.\n• Desenvolvimento em PHP, WordPress, React.js, Next.js e aplicações web, com manutenção e hospedagem das entregas.",
  },
  {
    title: "Desenvolvedor Web Full-Stack Pleno",
    company: "Autônomo - Agência Maya Comunicação",
    location: "São José do Rio Preto/SP",
    startDate: "outubro/2021",
    endDate: "abril/2023",
    description:
      "• Desenvolvimento full-stack de sites institucionais, landing pages e lojas de e-commerce para clientes da agência.\n• Implementação em PHP, WordPress, Next.js e aplicações web com scripts JavaScript sob medida.\n• Manutenção das aplicações entregues, incluindo hospedagem, configuração de domínios e publicação.",
  },
  {
    title: "Desenvolvedor Web Full-Stack",
    company: "Autônomo",
    location: "São José do Rio Preto/SP",
    startDate: "janeiro/2018",
    endDate: "janeiro/2026",
    description:
      "• Atuação autônoma no desenvolvimento web full-stack para clientes de diferentes segmentos, com relacionamento direto e responsabilidade pela entrega.\n• Desenvolvimento de sites institucionais, landing pages, e-commerce e aplicações web em WordPress, PHP, React.js, Next.js e JavaScript.\n• Manutenção e hospedagem das soluções após a entrega.",
  }
];

export const educations: Education[] = [
  {
    course: "Ensino Médio Completo",
    institution: "E.E. Prof. Bento Abelaira Gomes",
    location: "São José do Rio Preto/SP",
    startDate: "2012",
    endDate: "2012",
    complete: "complete",
  },
];

export const courses: Course[] = [
  {
    course: "Treinamento em Inteligência Artificial - Gemini e Claude",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
  {
    course: "Treinamento em Segurança na Era da IA",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
  {
    course: "Treinamento em SGSI - Gestão de Identidades e Acessos",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
];
