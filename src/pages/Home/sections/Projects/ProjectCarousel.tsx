import { AnimatePresence, motion } from "framer-motion";
import { useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import Icon from "../../../../components/ui/Icon";
import type { Project } from "../../../../data/projects";
import { useLocalized } from "../../../../hooks/useLocalized";

const pad = (n: number) => String(n).padStart(2, "0");

const ProjectCarousel = ({ items }: { items: Project[] }) => {
  const { t } = useTranslation();
  const { l } = useLocalized();
  // [índice atual, direção da última troca] — a direção decide de que lado a imagem entra.
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const project = items[index];
  if (!project) return null;

  const go = (step: number) => setState(([i]) => [(i + step + items.length) % items.length, step]);
  const goTo = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const arrowClass =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-abyss/55 text-white backdrop-blur-sm transition hover:bg-abyss/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-seafoam";
  const roundBtn =
    "grid h-11 w-11 place-items-center rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-seafoam";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t("projTitle")}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="flex h-full flex-col overflow-hidden rounded-[24px] bg-abyss text-white shadow-[0_8px_24px_rgba(1,44,50,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-seafoam"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#013f47]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
            key={project.id}
            src={project.image}
            alt={project.title}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? "100%" : "-100%", opacity: 0.4 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d >= 0 ? "-100%" : "100%", opacity: 0.4 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            drag={items.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            draggable={false}
            className="absolute inset-0 h-full w-full cursor-grab select-none object-cover active:cursor-grabbing"
          />
        </AnimatePresence>

        {items.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={t("projPrev")} className={`${arrowClass} left-3`}>
              <Icon name="arrow" size={20} className="rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t("projNext")} className={`${arrowClass} right-3`}>
              <Icon name="arrow" size={20} />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-mono text-xl font-bold tracking-tight md:text-2xl">{project.title}</h3>
              <div className="flex shrink-0 gap-2">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t("projRepo")}: ${project.title}`}
                    className={`${roundBtn} border border-white/25 hover:bg-white/10`}
                  >
                    <Icon name="github" size={20} />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t("projDemo")}: ${project.title}`}
                    className={`${roundBtn} bg-white text-abyss hover:bg-seafoam`}
                  >
                    <Icon name="external" size={18} />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-2 font-mono text-sm leading-relaxed text-white/75 md:text-base">{l(project.summary)}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs text-seafoam">
                  #{tag}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <div className="mt-auto flex items-center justify-between pt-5">
            <div className="flex gap-2">
              {items.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={t("projGoTo", { n: i + 1 })}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-seafoam" : "w-2 bg-white/30 hover:bg-white/50"}`}
                />
              ))}
            </div>
            <p className="font-mono text-xs tracking-widest text-white/60">
              {pad(index + 1)} / {pad(items.length)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCarousel;
