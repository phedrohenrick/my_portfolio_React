import { achievements } from "../data/achievements";
import { articles } from "../data/articles";
import { recommendations } from "../data/recommendations";

// Seções da home na ordem em que aparecem. As que estão sem conteúdo não são exibidas
// e ficam fora da contagem, para a numeração não pular. O hero é a 01.
const visible = [
  "hero",
  "learning",
  "toolbox",
  "projects",
  "about",
  ...(articles.length > 0 ? ["articles"] : []),
  "experience",
  ...(achievements.length > 0 ? ["achievements"] : []),
  ...(recommendations.length > 0 ? ["recommendations"] : []),
  "contact",
];

export type SectionId = "learning" | "toolbox" | "articles" | "about" | "experience" | "projects" | "achievements" | "recommendations" | "contact";

// "sobre" → "// 02 — sobre"
export const sectionComment = (id: SectionId, label: string) =>
  `// ${String(visible.indexOf(id) + 1).padStart(2, "0")} — ${label}`;
