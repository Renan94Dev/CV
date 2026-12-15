import {
  BirthdayIcon,
  EmailIcon,
  GithubIcon,
  LinkIcon,
  LinkedInIcon,
  MapPinIcon,
  PhoneIcon,
  WorldIcon,
} from "@/components/Icons";
import {
  Education,
  Experiences,
  HardSkill,
  SocialMedia,
  UserInfo,
} from "./types";

export const userInfo: UserInfo = {
  name: "Renan \n Odilon Pardal",
  profession: "Software Engineer | Full-Stack Developer",
  urlPic: "/pic.jpg",
  resume:
    "Profissional de tecnologia com cerca de 9 anos de experiência em desenvolvimento Full-Stack, atuando com JavaScript, TypeScript, React.js, React-Native, Next.js, Node.js, NestJS, PHP e ASP.NET. Atualmente, expandindo minha atuação em Inteligência Artificial, com foco em IA Agêntica, desenvolvimento de agentes inteligentes, integração de LLMs e automação de processos. Apaixonado por tecnologia e pela construção de soluções inovadoras, eficientes e capazes de resolver problemas reais de negócio.",
  extraInfo: {
    nationality: {
      value: "Brasileiro",
      icon: WorldIcon,
    },
    location: {
      value: "São José do Rio Preto/SP",
      icon: MapPinIcon,
    },
    birthDate: {
      value: "11 Out, 1994",
      icon: BirthdayIcon,
    },
    email: {
      value: "rodilon10@gmail.com",
      icon: EmailIcon,
    },
    phone: {
      value: "(17) 98192-9092",
      icon: PhoneIcon,
      href: "https://wa.me/"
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
    label: "renan-portfolio-omega.vercel.app",
    link: "https://renan-portfolio-omega.vercel.app/",
    icon: LinkIcon,
  },
];

export const hardSkill: HardSkill = [
  "OpenCode",
  "Antigrativy",
  "KiloCode",
  "JavaScript",
  "TypeScript",
  "React.js",
  "React-Native",
  "Next.js",
  "Node.js",
  "Nest.js",
  "Firebase",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "S.O.L.I.D",
  "Design Patterns",
  "DDD",
  "TDD",
  "Clean Code",
  "Clean Architecture",
  "Hexagonal Architecture",
  "Docker",
  "Expo",
  "Git",
  "GitHub",
  "BitBucket",
  "WordPress",
  "DNS, Domínios, SSL, FTP",
  "Scrum",
  "Kanban",
  "Orms",
  "Play Store",
  "Apple Store",
];

export const softSkill: HardSkill = [
  "Proatividade",
  "Trabalho em equipe",
  "Resiliência",
  "Autocriatividade",
  "Empatia",
  "Empreendedorismo",
  "Adaptabilidade",
];

export const experiences: Experiences = [
  {
    title: "Software Engineer",
    company: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    description:
      "Atuo na equipe Manhattan, uma iniciativa focada em reconstruir o principal produto da empresa, responsável por cerca de 90% do faturamento. Tenho autonomia para propor novas abordagens de produto, arquitetura e tecnologia, repensando a solução atual para torná-la mais moderna, flexível e escalável. Participo diretamente da engenharia e arquitetura da nova plataforma, desde as decisões técnicas até o desenvolvimento da próxima geração do produto.",
  },
  {
    title: "Software Engineer Pleno",
    company: "Konsi",
    location: "Remoto",
    startDate: "2023",
    endDate: "2025",
    description:
      "Desenvolvimento e manutenção de APIs internas e CRM interno, análise e correções de bugs e implementações de novas features via protótipo Figma. ASP.NET/JavaScript/TypeScript - Scrum/Kanbam - AWS (ECS, EC2) - Testes unitários - Sentry - MongoDB - PostgreSQL - Docker - RabbitMQ - GIT - GitHub - CI/CD - Code Review.",
  },
  {
    title: "Desenvolvedor Web full-stack Pleno",
    company: "Agência Maya Comunicação",
    location: "São José Do Rio Preto/SP",
    startDate: "2021",
    endDate: "2023",
    description:
      "Sites institucionais, Landing Pages, Sites Wordpress, Lojas de e-commerces, Aplicações fullstack web, Desenvolvimento de scripts JavaScript, manutenção de sites e hospedagem.",
  },
  {
    title: "Desenvolvedor Web full-stack Pleno",
    company: "Agência Pluz",
    location: "São José Do Rio Preto/SP - Remoto",
    startDate: "2022",
    endDate: "2025",
    description:
      "Prestação de serviços web como: Sites institucionais, Landing Pages, Sites Wordpress, Lojas de e-commerces, Aplicações fullstack web, manutenção de sites e hospedagem.",
  },
  {
    title: "Desenvolvedor web full-stack",
    company: "Autonômo",
    location: "São José Do Rio Preto/SP",
    startDate: "2018",
    endDate: "2026",
    description:
      "Prestação de serviços web como: Sites institucionais, Landing Pages, Sites Wordpress, Lojas de e-commerces, Aplicações web, manutenção de sites e hospedagem.",
  }
];

export const educations: Education[] = [
  {
    course: "Treinamento de SGSI - Gestão de Identidades e Acessos.",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
  {
    course: "Treinamento em segurança na era da IA.",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
  {
    course: "Treinamento de Inteligência Artificial - Gemini e Claude.",
    institution: "Auto Avaliar",
    location: "Remoto",
    startDate: "2026",
    endDate: "2026",
    complete: "complete",
  },
  {
    course: "Ensino Médio Completo.",
    institution: "E.E. Prof. Bento Abelaira Gomes",
    location: "São José Do Rio Preto/SP",
    startDate: "2004",
    endDate: "2012",
    complete: "complete",
  },
];
