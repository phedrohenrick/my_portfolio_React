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
    role: { pt: "Desenvolvedor Backend Java", en: "Backend Java Developer" },
    company: { pt: "Global Code — The Developer's Conference", en: "Global Code — The Developer's Conference" },
    period: { pt: "Abril de 2025 — Atual", en: "April 2025 — Present" },
    description: {
      // Cada frase vira um item da lista na seção Experiência.
      pt: "Desenvolvi a lógica do check-in autoatendimento com Java, Quarkus e Server-Driven UI, integrando a busca de participantes e a impressão de crachás: o check-in caiu de 90 para menos de 10 segundos por pessoa (mais de 89% de redução no tempo de espera), acabando com as filas nos eventos. Desenvolvo e mantenho APIs REST de inscrições, pagamentos e gestão de participantes com Java, Spring Boot e Quarkus, além das integrações corporativas com RD Station e ESummit. Reduzi em mais de 90 ms a latência dos relatórios de eventos com milhares de inscritos, com tabelas virtualizadas, paginação e ordenação no banco e geração de CSV no servidor, e levei a solução para outras partes do sistema. Eliminei consultas N+1 em telas críticas, trocando mais de 100 queries SQL por uma só com projeções JPA, e reduzi as buscas do check-in de N queries para uma, paginada em lotes de 1.000 registros. Substituí atualizações manuais no banco de produção por um fluxo automatizado com etapas de confirmação, transações atômicas e trilha de auditoria, garantindo a integridade dos dados com testes automatizados dedicados. Criei o controle de presença em massa e a importação de planilhas, eliminando operações manuais repetitivas, e otimizei a consolidação de dados de eventos com mais de 100.000 leituras de scanner. Construí um alerta personalizado no AWS CloudWatch para detectar falhas que as métricas de erro padrão do AWS Lambda não pegavam. Desenvolvi relatórios operacionais e financeiros com SQL e JPA/Hibernate, evitei o vazamento de dados pessoais sensíveis nos logs e contribuo na resolução de incidentes em produção, em testes automatizados e em testes de performance com JUnit, Mockito e JMeter.",
      en: "I developed the self-service check-in logic using Java, Quarkus, and Server-Driven UI, integrating attendee search and badge printing: check-in time dropped from 90 to under 10 seconds per person (over 89% less waiting time), completely eliminating check-in queues at events. I develop and maintain REST APIs for registration, payments, and attendee management using Java, Spring Boot, and Quarkus, and maintain enterprise integrations with RD Station and ESummit. I reduced reporting latency by over 90 ms for events with thousands of registrants by implementing virtualized tables, database pagination and sorting, and server-side CSV generation, then extended the solution to other parts of the system. I eliminated N+1 queries on critical screens, reducing over 100 SQL queries to a single one with JPA projections, and cut check-in searches from N queries down to one, paginated in batches of 1,000 records. I replaced manual production database updates with an automated workflow featuring confirmation steps, atomic transactions, and audit trails, ensuring data integrity through dedicated automated tests. I built bulk attendance tracking and spreadsheet import features, eliminating repetitive manual operations, and optimized data consolidation for events with over 100,000 scanner reads. I built a custom AWS CloudWatch alert to detect failures missed by conventional AWS Lambda error metrics. I developed operational and financial reports using SQL and JPA/Hibernate, prevented sensitive personal data from leaking into logs, and contribute to production incident resolution, automated testing, and performance testing with JUnit, Mockito, and JMeter.",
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
    role: { pt: "Instrutor Java — Programação Orientada a Objetos", en: "Java Instructor — Object-Oriented Programming" },
    company: { pt: "Instituto Federal de Goiás (IFG)", en: "Instituto Federal de Goiás (IFG)" },
    period: { pt: "Dezembro de 2024 — Maio de 2025", en: "December 2024 — May 2025" },
    description: {
      pt: "Ajudei os alunos a entender Java, Programação Orientada a Objetos e algoritmos, contribuindo para uma melhora de 85% nas notas da turma. Conduzi sessões de programação entre colegas e projetos em grupo, estimulando o trabalho em equipe e a resolução de problemas. Dei suporte em tempo real nas aulas de laboratório, ajudando os alunos a aplicar os conceitos e a escrever código limpo e sem erros. Orientei os alunos na escrita de testes com JUnit e Mockito, aprofundando o entendimento de testes automatizados e qualidade de código. Participei da criação de tutoriais e workshops de Java e Spring Boot, fortalecendo a prática de programação dos alunos.",
      en: "I helped students understand Java programming concepts, including Object-Oriented Programming and algorithms, contributing to an 85% improvement in student grades. I led peer coding sessions and group projects, promoting teamwork and problem-solving skills. I provided real-time support during lab sessions, helping students implement concepts efficiently and write clean, error-free code. I guided students in writing JUnit and Mockito tests, improving their understanding of automated testing and code quality. I took part in creating tutorials and workshops on Java and Spring Boot, strengthening students' practical programming skills.",
    },
    photos: [],
  },
  {
    id: "telgo",
    role: { pt: "Analista de Suporte de Redes — Estágio", en: "Network Support Analyst — Internship" },
    company: { pt: "Telgo Telecom", en: "Telgo Telecom" },
    period: { pt: "Setembro de 2022 — Novembro de 2023", en: "September 2022 — November 2023" },
    description: {
      pt: "Fui responsável pela análise inicial e pelo monitoramento de redes e ambientes corporativos. Trabalhei com hardware de rede (roteadores, Mikrotik, Datacom, Stavix, TP-Link), fazendo as configurações essenciais para o funcionamento, com contato diário com tecnologia wireless e teoria de fibra óptica. Atualizei e documentei as atividades do setor de redes e conectividade usando Zabbix e Grafana, e participei da homologação de equipamentos para implantação de rede. O contato direto com clientes corporativos como suporte de redes júnior e o trabalho em equipe no NOC (Network Operations Center) desenvolveram minha comunicação interpessoal.",
      en: "I was responsible for the initial analysis and monitoring of enterprise networks and corporate environments. I worked hands-on with network hardware (routers, Mikrotik, Datacom, Stavix, TP-Link), handling the essential configurations for proper operation, with daily exposure to wireless technology and fiber optics theory. I updated and documented the network and connectivity team's activities using Zabbix and Grafana, and took part in equipment certification for network deployment. Direct contact with corporate clients as a junior network support analyst and teamwork in the Network Operations Center (NOC) developed my interpersonal communication skills.",
    },
  },
];
