import { useTranslation } from "react-i18next";
import Icon from "../../../../components/ui/Icon";
import Reveal from "../../../../components/ui/Reveal";
import Tag from "../../../../components/ui/Tag";
import { githubRepoCount, projects, type Project } from "../../../../data/projects";
import { social } from "../../../../data/social";
import { useLocalized } from "../../../../hooks/useLocalized";
import ProjectCarousel from "./ProjectCarousel";

const SideCard = ({ project }: { project: Project }) => {
  const { l } = useLocalized();
  const href = project.repo ?? project.demo;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white transition hover:border-seafoam hover:shadow-[0_8px_20px_rgba(1,44,50,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-seafoam"
    >
      {/* No desktop a imagem estica para as duas colunas terminarem na mesma altura. */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-abyss lg:aspect-auto lg:min-h-[140px] lg:flex-1">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="truncate font-mono text-base font-bold text-abyss">{project.title}</h3>
          <Icon
            name={project.repo ? "github" : "external"}
            size={18}
            className="shrink-0 text-mist transition-colors group-hover:text-abyss"
          />
        </div>
        <p className="mt-1.5 line-clamp-2 font-mono text-sm leading-relaxed text-mist">{l(project.summary)}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag} tone="tide">
              {tag}
            </Tag>
          ))}
        </div>
      </div>
    </a>
  );
};

const Projects = () => {
  const { t } = useTranslation();
  const carousel = projects.filter((p) => p.slot === "carousel");
  const side = projects.filter((p) => p.slot === "side");

  return (
    <section id="projetos" className="mx-auto w-full max-w-6xl px-4 md:px-8 py-16 md:py-24">
      <header className="mb-10 text-center">
        <p className="font-mono text-sm text-mist">{t("projComment")}</p>
        <h2 className="mt-1 font-mono text-3xl font-bold tracking-tight text-abyss md:text-4xl">{t("projTitle")}</h2>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 font-mono text-base text-mist">
          <p>
            {t("projSubtitle")}{" "}
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              className="text-lagoon-ink underline decoration-seafoam decoration-2 underline-offset-4 hover:text-abyss"
            >
              {t("projGithub")}
            </a>
          </p>
          <a
            href={`${social.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm text-abyss transition hover:border-seafoam"
          >
            <Icon name="github" size={14} />
            {t("projRepoCount", { count: githubRepoCount })}
          </a>
        </div>
      </header>

      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <ProjectCarousel items={carousel} />
          {side.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:flex lg:flex-col">
              {side.map((p) => (
                <div key={p.id} className="lg:flex-1">
                  <SideCard project={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </Reveal>

      <div className="mt-10 text-center">
        <a
          href={social.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-abyss/20 px-5 py-2.5 font-mono text-sm font-medium text-abyss transition hover:border-abyss hover:bg-abyss hover:text-white"
        >
          <Icon name="github" size={16} />
          {t("projAll")}
          <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  );
};

export default Projects;
