# Plano — nova seção "Projetos pessoais"

Inspiração: print enviado (vitrine grande com carrossel à esquerda + 2 cards empilhados à direita).
Objetivo: mesma ideia de vitrine, mas com a identidade do portfólio (paleta abyss/seafoam, fonte mono) e alguns detalhes diferentes.

## Cabeçalho

- Centralizado, no mesmo estilo da seção de Artigos (título mono + subtítulo).
- Título: **Projetos pessoais** / *Personal projects*.
- Subtítulo: "Código aberto no **meu GitHub**" com link para o perfil.
- **Diferença do print:** no lugar do botão "Star 116", um selo com o número de repositórios públicos ("12 repositórios"), escrito à mão nos dados (sem chamar a API do GitHub).

## Layout (desktop)

```
┌──────────────────────────────────────┐ ┌───────────────────┐
│                                      │ │   imagem 16:9     │
│   CARROSSEL (projeto em destaque)    │ ├───────────────────┤
│   imagem cobrindo o card inteiro     │ │ nome-do-projeto  ⌥│
│   ‹                              ›   │ │ resumo (2 linhas) │
│                                      │ └───────────────────┘
│ nome-do-projeto                      │ ┌───────────────────┐
│ resumo curto (1–2 linhas)            │ │   imagem 16:9     │
│ [java] [quarkus] [kafka]   (gh) (↗)  │ ├───────────────────┤
│ ● ○ ○                     01 / 03    │ │ nome-do-projeto  ⌥│
└──────────────────────────────────────┘ │ resumo (2 linhas) │
                                         └───────────────────┘
                 [ ver todos no GitHub → ]
```

- Grade `lg:grid-cols-[2fr_1fr]`; no celular tudo vira uma coluna (carrossel em cima, cards embaixo).
- **Carrossel:** imagem de fundo com degradê escuro embaixo; nome em mono grande, resumo, tags e botões redondos (GitHub / ver online).
  - Setas ‹ › nas laterais + **pontinhos e contador "01 / 03"** (o print não tem — é a nossa variação).
  - Troca com fade/slide do framer-motion; teclado (← →) e swipe no celular; sem autoplay.
- **Cards da direita:** imagem em cima, nome em mono + ícone do GitHub, resumo cortado em 2 linhas; o card inteiro é clicável. Hover: imagem dá um leve zoom e a borda fica seafoam.
  - **Diferença do print:** sem estrelas/forks (os repositórios têm poucas); no lugar, 2–3 tags pequenas de tecnologia.
- Botão "ver todos no GitHub →" centralizado embaixo.

## Dados

- `src/data/projects.ts` ganha um campo `summary` (1 frase curta, pt/en) — as descrições atuais são longas demais pra esse layout. A `description` longa sai.
- Novo campo `slot: "carousel" | "side"` para escolher onde cada projeto aparece.
- Proposta de distribuição:
  - **Carrossel:** Priatoo, Backend Mineradora (Quarkus + Kafka), API Call for Papers.
  - **Lateral:** Spring REST API, Estoque (Angular).
  - **Meu portfólio:** sai da vitrine (o próprio site já é ele) — ou entra no carrossel, se preferir.
- Textos do cabeçalho em `src/locale/{pt,en}.json`.

## Arquivos

- `src/pages/Home/sections/Projects/Projects.tsx` — reescrito (vitrine).
- `src/pages/Home/sections/Projects/ProjectCarousel.tsx` — novo.
- `src/data/projects.ts`, `src/locale/pt.json`, `src/locale/en.json`.
- `src/pages/Home/sections/Projects/dist/Projects.js` — arquivo de build antigo e solto; remover.

## Pontos para você decidir

1. A distribuição acima (carrossel × lateral × portfólio fora) está boa?
2. A Mineradora usa a imagem `inDevelopment.png` (placeholder). Tem um print melhor dela? Imagens horizontais 16:9 ficam melhores no carrossel.
3. O selo de "N repositórios" no cabeçalho pode ficar, ou prefere sem?
