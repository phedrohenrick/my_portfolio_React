import type { Localized, Photo } from "./types";

// Marcação: **palavra** vira destaque em seaglass-ink.
export const aboutParagraphs: Localized[] = [
  {
    pt: "Olá! Sou o **Phedro**, **desenvolvedor de software Java** com experiência em plataformas de alto tráfego, APIs REST e sistemas distribuídos que atendem dezenas de milhares de participantes. Ao longo da carreira, foquei em resolver desafios complexos de **performance, escalabilidade e confiabilidade**, entregando soluções que reduzem custos e tempo de espera.",
    en: "Hello! I'm **Phedro**, a **Java software developer** with experience in high-traffic platforms, REST APIs, and distributed systems serving tens of thousands of participants. Throughout my career, I've focused on solving complex **performance, scalability, and reliability** challenges, delivering solutions that reduce costs and waiting times.",
  },
  {
    pt: "Reduzi o tempo de check-in dos eventos em cerca de **89%**, de 90 para menos de 10 segundos por participante, com uma solução em Java e Quarkus. Eliminei gargalos de performance trocando **mais de 100 consultas SQL por uma só** em operações críticas. Também projetei uma arquitetura **multi-tenant**, implementei cobrança por assinatura com Stripe e acabei com quedas recorrentes em produção automatizando a renovação de certificados TLS.",
    en: "I reduced event check-in time by approximately **89%**, from 90 to under 10 seconds per participant, with a solution built in Java and Quarkus. I eliminated performance bottlenecks by reducing **over 100 SQL queries to a single one** in critical operations. I also designed a **multi-tenant** architecture, implemented subscription billing with Stripe, and eliminated recurring production outages by automating TLS certificate renewal.",
  },
  {
    pt: "Minha stack principal é **Java 11+, Spring Boot 2+ e Quarkus**, com microsserviços, PostgreSQL e JPA/Hibernate, além de testes automatizados com JUnit e Mockito, AWS, Docker, CI/CD e observabilidade. No **front-end**, trabalho com React, Angular e TypeScript, aplicando Clean Code, SOLID e boas práticas de engenharia de software.",
    en: "My core stack is **Java 11+, Spring Boot 2+, and Quarkus**, with microservices, PostgreSQL, and JPA/Hibernate, plus automated testing with JUnit and Mockito, AWS, Docker, CI/CD, and observability. On the **front end**, I work with React, Angular, and TypeScript, applying Clean Code, SOLID principles, and software engineering best practices.",
  },
  {
    pt: "Valorizo autonomia e busco crescer assumindo mais responsabilidade em decisões de arquitetura, integrações, segurança, infraestrutura e operação em produção. Também valorizo colaboração e compartilhar conhecimento, sempre melhorando minhas habilidades técnicas para entregar soluções que gerem **valor real para o negócio**.",
    en: "I value autonomy and keep looking for opportunities to grow by taking on greater responsibilities in architectural decisions, integrations, security, infrastructure, and production operations. I also value collaboration and knowledge sharing, always improving my technical skills to deliver solutions that create **real business value**.",
  },
];

// TODO: foto pessoal opcional da seção Sobre (ex.: { src: "/images/about/foto.jpg", alt: { pt: "...", en: "..." } })
export const aboutPhoto: Photo | null = null;

// Bloco "agora": usa só o que já está no código (Global Code / sistemas do TDC).
export const nowBlock = {
  working: {
    pt: "backend Java na Global Code, nos sistemas do TDC",
    en: "Java backend at Global Code, on the TDC systems",
  },
  // TODO: "próximo passo" — preencher com o que você quer fazer em seguida; vazio = linha não aparece.
  next: null as Localized | null,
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
