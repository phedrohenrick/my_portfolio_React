import gcTdcFloripa from "../assets/images/experience/globalcode-tdc-floripa.jpg";
import gcTdcSp from "../assets/images/experience/globalcode-tdc-sp-2026.jpg";
import gcSetup from "../assets/images/experience/globalcode-setup.jpg";
import gcVoo from "../assets/images/experience/globalcode-voo.jpg";
import priatooIpad from "../assets/images/experience/priatoo-ipad.jpg";
import priatooMesa from "../assets/images/experience/priatoo-mesa.jpg";
import priatooSelfie from "../assets/images/experience/priatoo-selfie.jpg";
import type { Localized, Photo } from "./types";

export type ExperienceItem = {
  id: string;
  role: Localized;
  company: Localized;
  period: Localized;
  description: Localized;
  link?: string;
  // TODO: fotos de cada experiência (TDC, palco, totens, equipe...).
  // Lista vazia = molduras vazias reservando o espaço. Sem o campo = sem faixa de fotos.
  photos?: Photo[];
};

/* Exemplo:
  photos: [
    { src: "/images/experience/tdc-palco.jpg", alt: { pt: "Palco do TDC", en: "TDC stage" } },
  ],
*/

export const experiences: ExperienceItem[] = [
  {
    id: "globalcode",
    role: { pt: "Desenvolvedor Java", en: "Java Developer" },
    company: { pt: "Globalcode — The Developer's Conference (TDC)", en: "Globalcode — The Developer's Conference (TDC)" },
    period: { pt: "Abril de 2025 — Atual", en: "April 2025 — Present" },
    description: {
      // Cada frase vira um item da lista na seção Experiência.
      pt: "Reduzi o credenciamento de 90 para menos de 10 segundos por participante (89%) com um totem de autoatendimento em Java 17, Quarkus e Server-Driven UI. Desenvolvo APIs REST de inscrições, pagamentos e participantes com Spring Boot e Quarkus numa plataforma de alto tráfego. Reduzi a latência dos relatórios de 2 s para 90 ms (95%) com paginação no banco, CSV no servidor e tabelas virtualizadas. Centralizei o acesso às funções AWS Lambda com API Gateway e domínio personalizado. Troquei alterações manuais no banco de produção por um fluxo automatizado com transações atômicas, testado com JUnit 5 e Mockito. Implementei mensageria entre microsserviços com Apache Kafka, monitoramento com CloudWatch e pipelines CI/CD na AWS.",
      en: "Cut check-in from 90 to under 10 seconds per attendee (89%) with a self-service kiosk built in Java 17, Quarkus, and Server-Driven UI. Build REST APIs for registration, payments, and attendees with Spring Boot and Quarkus on a high-traffic platform. Cut report latency from 2 s to 90 ms (95%) with database pagination, server-side CSV, and virtualized tables. Centralized access to AWS Lambda functions with API Gateway and a custom domain. Replaced manual production database changes with an automated flow using atomic transactions, tested with JUnit 5 and Mockito. Implemented messaging between microservices with Apache Kafka, monitoring with CloudWatch, and CI/CD pipelines on AWS.",
    },
    photos: [
      {
        src: gcSetup,
        alt: { pt: "Phedro no setup de trabalho, com código no monitor", en: "Phedro at the desk setup, with code on the monitor" },
      },
      {
        src: gcTdcFloripa,
        alt: { pt: "Phedro no TDC Florianópolis, com crachá da organização", en: "Phedro at TDC Florianópolis, wearing an organizer badge" },
      },
      {
        src: gcTdcSp,
        alt: { pt: "Phedro na plateia do TDC São Paulo 2026", en: "Phedro in the audience at TDC São Paulo 2026" },
      },
      {
        src: gcVoo,
        alt: { pt: "Vista da janela do avião sobre o litoral", en: "View from the airplane window over the coastline" },
      },
    ],
  },
  {
    id: "priatoo",
    role: { pt: "Desenvolvedor Full Stack — Projeto Autônomo", en: "Full Stack Developer — Independent Project" },
    company: { pt: "Priatoo", en: "Priatoo" },
    period: { pt: "Projeto autônomo", en: "Independent project" },
    description: {
      pt: "Atuei como engenheiro full stack em um SaaS de cardápio digital multi-tenant: backend em Java 21 e Spring Boot, com autenticação via Spring Security (OAuth2/JWT) e Keycloak, PostgreSQL e Nginx como proxy reverso via Docker Compose. No frontend, construí em React três frentes — landing de captação, cardápio digital do cliente e painel de gestão do lojista — com temas dinâmicos por tenant.",
      en: "I worked as a full stack engineer on a multi-tenant digital menu SaaS: Java 21 and Spring Boot backend with Spring Security (OAuth2/JWT) authentication and Keycloak, PostgreSQL, and Nginx as a reverse proxy via Docker Compose. On the frontend, I built three fronts in React — the marketing landing page, the customer-facing digital menu, and the shop owner's management panel — with dynamic per-tenant theming.",
    },
    link: "https://priatoo.com.br",
    photos: [
      {
        src: priatooSelfie,
        alt: {
          pt: "Phedro no setup de trabalho, com o logo do Priatoo no monitor",
          en: "Phedro at the desk setup, with the Priatoo logo on the monitor",
        },
      },
      {
        src: priatooIpad,
        alt: {
          pt: "Landing page do Priatoo aberta num iPad, com uma impressora térmica de pedidos na frente",
          en: "Priatoo landing page on an iPad, with a thermal order printer in front",
        },
      },
      {
        src: priatooMesa,
        alt: {
          pt: "Mesa de trabalho vista de cima, com monitor, notebook, iPad e impressora de pedidos",
          en: "Top-down view of the desk, with monitor, laptop, iPad and order printer",
        },
      },
    ],
  },
  {
    id: "ifg",
    role: { pt: "Instrutor e Monitor de Java (POO)", en: "Java Instructor & Teaching Assistant (OOP)" },
    company: { pt: "Instituto Federal de Goiás (IFG)", en: "Instituto Federal de Goiás (IFG)" },
    period: { pt: "Junho de 2024 — Janeiro de 2025", en: "June 2024 — January 2025" },
    description: {
      pt: "Dei monitoria de Programação Orientada a Objetos em Java e workshops de Java e Spring Boot, com foco em qualidade de código e testes. Criei como material prático um sistema de microsserviços com Apache Kafka que processa cotações do dólar e propostas de compra.",
      en: "Taught Object-Oriented Programming in Java as a teaching assistant and ran Java and Spring Boot workshops focused on code quality and testing. Built, as hands-on material, a microservices system with Apache Kafka that processes dollar exchange rates and purchase proposals.",
    },
    photos: [],
  },
  {
    id: "telgo",
    role: { pt: "Analista de Suporte de Redes — Estágio", en: "Network Support Analyst — Internship" },
    company: { pt: "Telgo Telecom", en: "Telgo Telecom" },
    period: { pt: "Setembro de 2022 — Novembro de 2023", en: "September 2022 — November 2023" },
    description: {
      pt: "Monitorei redes corporativas com Zabbix e Grafana e configurei equipamentos Mikrotik, Datacom e TP-Link. Atendi clientes corporativos e trabalhei em equipe no NOC.",
      en: "Monitored corporate networks with Zabbix and Grafana and configured Mikrotik, Datacom, and TP-Link equipment. Supported corporate clients and worked as part of the NOC team.",
    },
  },
];
