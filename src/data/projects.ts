import type { Localized } from "./types";

export type Project = {
  id: string;
  title: string;
  // Uma frase curta: aparece no carrossel e nos cards laterais.
  summary: Localized;
  image: string;
  // Cor de fundo do quadro 16:9. Com ela, a imagem aparece inteira em vez de ser cortada.
  imageBg?: string;
  repo?: string;
  demo?: string;
  tags: string[];
  // carousel = vitrine grande à esquerda; side = cards empilhados à direita.
  slot: "carousel" | "side";
};

const img = (name: string) => `/DownloadFiles/images/${name}`;

// Número de repositórios públicos mostrado no selo do cabeçalho (atualizar à mão).
export const githubRepoCount = 21;

export const projects: Project[] = [
  {
    id: "priatoo",
    title: "priatoo",
    summary: {
      pt: "SaaS de cardápio digital multi-tenant que construí do zero, do backend em Spring Boot ao frontend em React.",
      en: "Multi-tenant digital menu SaaS I built from scratch, from the Spring Boot backend to the React frontend.",
    },
    image: img("priatoo.png"),
    imageBg: "#3a2323",
    demo: "https://priatoo.com.br",
    tags: ["java-21", "spring-boot", "keycloak", "postgresql", "react"],
    slot: "carousel",
  },
  {
    id: "mineradora",
    title: "Comunicação assíncrona com apache kafka",
    summary: {
      pt: "Microsserviços em Quarkus que trocam eventos pelo Kafka para cruzar propostas de compra com a cotação do dólar.",
      en: "Quarkus microservices exchanging Kafka events to match purchase proposals with the dollar exchange rate.",
    },
    image: img("mineradora.svg"),
    repo: "https://github.com/phedrohenrick/cotacao_microservice_quarkus",
    tags: ["quarkus", "kafka", "keycloak", "postgresql", "docker"],
    slot: "carousel",
  },
  {
    id: "callforpapers",
    title: "call-for-papers-api",
    summary: {
      pt: "API em Quarkus para gerenciar as submissões de um call for papers, com PostgreSQL e um cliente em React.",
      en: "Quarkus API to manage call-for-papers submissions, with PostgreSQL and a React client.",
    },
    image: img("api_Quarkus.png"),
    repo: "https://github.com/phedrohenrick/API_call_for_papers-Quarkus",
    tags: ["quarkus", "java-21", "postgresql", "docker"],
    slot: "carousel",
  },
  {
    id: "springapi",
    title: "spring-rest-api",
    summary: {
      pt: "API REST em Spring Boot com CRUD completo, Spring Security e PostgreSQL.",
      en: "Spring Boot REST API with full CRUD, Spring Security, and PostgreSQL.",
    },
    image: img("api.png"),
    repo: "https://github.com/phedrohenrick/Spring_webCrude",
    tags: ["spring-boot", "spring-security", "postgresql"],
    slot: "side",
  },
  {
    id: "estoque",
    title: "estoque-angular",
    summary: {
      pt: "Painel em Angular para cadastrar e acompanhar o estoque de produtos em tempo real.",
      en: "Angular dashboard to register products and track inventory in real time.",
    },
    image: img("dashboard.png"),
    repo: "https://github.com/phedrohenrick/Angular_webCrud",
    tags: ["angular", "typescript", "spring"],
    slot: "side",
  },
];
