import tdcConversa from "../assets/images/about/tdc-conversa.jpg";
import type { Localized, Photo } from "./types";

// Marcação: **palavra** vira destaque em seaglass-ink.
export const aboutParagraphs: Localized[] = [
  {
    pt: "Sou desenvolvedor de software com experiência em sistemas de alto tráfego de dados e escaláveis.",
    en: "I'm a software developer with experience in scalable, high-traffic data systems.",
  },
  {
    pt: "Sou otimista, acredito que junto de boas pessoas e boas ideias sou capaz de qualquer coisa.",
    en: "I'm an optimist: I believe that, alongside good people and good ideas, I'm capable of anything.",
  },
];

// Foto ao lado do texto da seção Sobre. null = o texto ocupa a largura toda.
export const aboutPhoto: Photo | null = {
  src: tdcConversa,
  alt: {
    pt: "Phedro conversando numa mesa durante o TDC, com fone de rádio no ouvido",
    en: "Phedro talking at a table during TDC, wearing a radio earpiece",
  },
};

export type ToolGroup = { name: Localized; tags: string[] };

export const toolbox: ToolGroup[] = [
  { name: { pt: "Backend", en: "Backend" }, tags: ["java", "spring-boot", "quarkus", "spring-security", "keycloak", "kafka"] },
  { name: { pt: "Cloud", en: "Cloud" }, tags: ["aws", "ecs", "sqs", "lambda", "cloudwatch", "cloudformation", "docker", "nginx", "ci-cd"] },
  { name: { pt: "Dados", en: "Data" }, tags: ["postgresql", "jpa", "hibernate"] },
  { name: { pt: "Testes", en: "Testing" }, tags: ["junit", "mockito", "jmeter"] },
  { name: { pt: "Front", en: "Front" }, tags: ["react", "typescript", "angular", "tailwind"] },
  { name: { pt: "Ferramentas & Segurança", en: "Tools & Security" }, tags: ["github", "security"] },
];

// Nuvem de tecnologias ao lado da caixa de ferramentas. size: 3 = maior, 1 = menor.
// Logos em public/images/tech (Devicon; Keycloak do Simple Icons).
export type TechLogo = { name: string; logo: string; size: 1 | 2 | 3 };

export const techCloud: TechLogo[] = [
  { name: "Java", logo: "/images/tech/java.svg", size: 3 },
  { name: "Spring", logo: "/images/tech/spring.svg", size: 3 },
  { name: "Docker", logo: "/images/tech/docker.svg", size: 2 },
  { name: "Quarkus", logo: "/images/tech/quarkus.svg", size: 2 },
  { name: "PostgreSQL", logo: "/images/tech/postgresql.svg", size: 2 },
  { name: "AWS", logo: "/images/tech/aws.svg", size: 2 },
  { name: "Kafka", logo: "/images/tech/kafka.svg", size: 1 },
  { name: "React", logo: "/images/tech/react.svg", size: 2 },
  { name: "TypeScript", logo: "/images/tech/typescript.svg", size: 1 },
  { name: "Keycloak", logo: "/images/tech/keycloak.svg", size: 1 },
  { name: "Nginx", logo: "/images/tech/nginx.svg", size: 1 },
  { name: "Hibernate", logo: "/images/tech/hibernate.svg", size: 1 },
  { name: "Angular", logo: "/images/tech/angular.svg", size: 1 },
  { name: "Tailwind CSS", logo: "/images/tech/tailwind.svg", size: 1 },
  { name: "GitHub", logo: "/images/tech/github.svg", size: 2 },
  { name: "Segurança", logo: "/images/tech/security.svg", size: 1 },
];
