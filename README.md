# Portfólio — Phedro Henrick

Meu site pessoal, em português e inglês: [phedev.com.br](https://www.phedev.com.br).
A ideia visual é um "diário de bordo": mar e tecnologia, com ondas interativas no topo.

## Tecnologias

- **React 18 + TypeScript + Vite**
- **Tailwind CSS**: cores e fontes em `tailwind.config.js`
- **framer-motion**: animações, respeitando `prefers-reduced-motion`
- **react-router-dom**: rotas `/` e `/artigos/:slug`
- **i18next**: textos em PT e EN
- **Vercel**: hospedagem, Analytics e a função `api/comments.ts`
- **Upstash Redis**: comentários dos artigos

## Como rodar

Requer Node 24.

```bash
git clone https://github.com/phedrohenrick/my_portfolio_React.git
cd my_portfolio_React
npm install
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | checagem de tipos e build de produção |
| `npm run preview` | serve o build localmente |
| `npm run lint` | ESLint |

### Comentários

O `npm run dev` não executa a API, então os comentários não carregam nele. Para testá-los, use
`vercel dev` com as variáveis `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`
(ou `KV_REST_API_URL` e `KV_REST_API_TOKEN`, criadas pela integração da Vercel).

## Onde editar

| Conteúdo | Arquivo |
|---|---|
| Sobre e ferramentas | `src/data/about.ts` |
| Experiência | `src/data/experience.ts` |
| Projetos | `src/data/projects.ts` |
| Conquistas (lista vazia = seção oculta) | `src/data/achievements.ts` |
| Recomendações | `src/data/recommendations.ts` |
| Artigos | `src/data/articles/` |
| Links e contato | `src/data/social.ts` |
| Textos de interface | `src/locale/pt.json` e `en.json` |

A numeração das seções é calculada em `src/lib/sections.ts`.

## Contato

[LinkedIn](https://www.linkedin.com/in/phedroleao) · [GitHub](https://github.com/phedrohenrick) · phedrohenrickdasilva@gmail.com
