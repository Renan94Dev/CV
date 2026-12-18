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
    status: {
        value: "Divorciado",
        icon: StatusIcon,
      },
    birthDate: {
        value: "11/10/1994",
        icon: BirthdayIcon,
      },
    location: {
        value: "São José do Rio Preto/SP",
        icon: MapPinIcon,
      },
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

export const experiences: Experiences = [
  {
    title: "Software Engineer",
    company: "Auto Avaliar",
    location: "Remoto",
    startDate: "fev/2026",
    endDate: "dez/2026",
    description:
      "• Integrante da equipe Manhattan, responsável pela reconstrução do principal produto da Auto Avaliar, que responde por cerca de 90% do faturamento da empresa.\n• Atuação direta na engenharia e na arquitetura da nova plataforma, das decisões técnicas à implementação da próxima geração do produto.\n• Autonomia para propor abordagens de produto, arquitetura e tecnologia, com foco em modernização, escalabilidade e manutenibilidade.\n• Reestruturação da solução atual em uma base mais flexível e sustentável, preparada para a evolução contínua do produto.",
  },
  {
    title: "Software Engineer Pleno",
    company: "Konsi",
    location: "Remoto",
    startDate: "set/2023",
    endDate: "out/2025",
    description:
      "• Desenvolvimento e manutenção de APIs e do CRM da empresa, utilizando ASP.NET, JavaScript e TypeScript.\n• Implementação de novas funcionalidades a partir de protótipos no Figma, em colaboração com as áreas de produto e design.\n• Modelagem e manutenção de dados em MongoDB e PostgreSQL.\n• Integração entre sistemas e processamento assíncrono de mensagens com RabbitMQ e APIs REST.\n• Deploy e operação em AWS (ECS e EC2), com Docker e pipelines de CI/CD.\n• Qualidade de software: testes unitários, revisão de código e monitoramento de erros com Sentry.\n• Investigação e correção de bugs, com atuação em times ágeis (Scrum e Kanban).",
  },
  {
    title: "Desenvolvedor Web Full-Stack Pleno",
    company: "Autônomo - Agência Pluz",
    location: "São José do Rio Preto/SP - Remoto",
    startDate: "fev/2022",
    endDate: "jan/2025",
    description:
      "• Prestação de serviços de desenvolvimento web full-stack para clientes da agência, com foco em sites institucionais, landing pages e lojas de e-commerce.\n• Desenvolvimento em WordPress e aplicações web, com manutenção e hospedagem das entregas.",
  },
  {
    title: "Desenvolvedor Web Full-Stack Pleno",
    company: "Autônomo - Agência Maya Comunicação",
    location: "São José do Rio Preto/SP",
    startDate: "out/2021",
    endDate: "abr/2023",
    description:
      "• Desenvolvimento full-stack de sites institucionais, landing pages e lojas de e-commerce para clientes da agência.\n• Implementação de sites em WordPress e de aplicações web com scripts JavaScript sob medida.\n• Manutenção das aplicações entregues, incluindo hospedagem, configuração de domínios e publicação.",
  },
  {
    title: "Desenvolvedor Web Full-Stack",
    company: "Autônomo",
    location: "São José do Rio Preto/SP",
    startDate: "jan/2018",
    endDate: "jan/2026",
    description:
      "• Atuação autônoma no desenvolvimento web full-stack para clientes de diferentes segmentos, com relacionamento direto e responsabilidade pela entrega.\n• Desenvolvimento de sites institucionais, landing pages, e-commerce e aplicações web em WordPress e JavaScript.\n• Manutenção e hospedagem das soluções após a entrega.",
  },
  {
    title: "Atendente do setor de garantia",
    company: "Maria de Fátima Guizi ME - (Vitally - Aparelhos para Academias)",
    location: "São José do Rio Preto/SP",
    startDate: "jun/2021",
    endDate: "jul/2021",
    description:
      "Atendimento ao cliente nos setores de garantia e reposição, por telefone e chat.",
  },
  {
    title: "Atendente de recepção de convênios",
    company: "Centro Médico Rio Preto LTDA - (Austa Hospital)",
    location: "São José do Rio Preto/SP",
    startDate: "mar/2019",
    endDate: "dez/2020",
    description:
      "Cadastro de fichas de atendimento, atendimento telefônico e execução de atividades administrativas.",
  },
  {
    title: "Atendente de recepção de convênios",
    company: "Irm. Da Santa Casa Mis. De S.J. Rio Preto",
    location: "São José do Rio Preto/SP",
    startDate: "jul/2017",
    endDate: "mar/2020",
    description:
      "Cadastro de fichas de atendimento, atendimento telefônico e execução de atividades administrativas.",
  },
  {
    title: "Auxiliar de cozinha - transição para garçom",
    company: "Rio Preto Point Comestíveis LTDA - (Habib's Av. Alberto Andaló)",
    location: "São José do Rio Preto/SP",
    startDate: "out/2016",
    endDate: "jul/2017",
    description:
      "Preparação de massas e refeições. Atendimento no salão.",
  },
  {
    title: "Atendente de call center técnico",
    company: "TEL Telecomunicações LTDA",
    location: "São José do Rio Preto/SP",
    startDate: "mai/2014",
    endDate: "set/2015",
    description:
      "Atendimento para registro de baixas e suporte às atividades da equipe técnica.",
  },
  {
    title: "Contínuo - Auxiliar Administrativo",
    company: "Irm. Da Santa Casa Mis. De S.J. Rio Preto",
    location: "São José do Rio Preto/SP",
    startDate: "out/2012",
    endDate: "set/2013",
    description:
      "Execução de serviços administrativos gerais no setor de internação e leitos.",
  },
  {
    title: "Jovem Aprendiz",
    company: "Associação Riopretense de Promoção do Menor Arprom",
    location: "São José do Rio Preto/SP",
    startDate: "jan/2011",
    endDate: "set/2012",
    description:
      "Execução de serviços administrativos gerais no setor de internação e leitos.",
  },
];

export const educations: Education[] = [
  {
    course: "Ensino Médio Completo",
    institution: "E.E. Prof. Bento Abelaira Gomes",
    location: "São José do Rio Preto/SP",
    startDate: "2004",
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
