import { useTranslation } from "react-i18next";
import Reveal from "../../../../components/ui/Reveal";
import SectionHeader from "../../../../components/ui/SectionHeader";
import Tag from "../../../../components/ui/Tag";
import TechCloud from "../../../../components/ui/TechCloud";
import { techCloud, toolbox } from "../../../../data/about";
import { useLocalized } from "../../../../hooks/useLocalized";
import { sectionComment } from "../../../../lib/sections";

const toneCycle = ["seaglass", "tide", "lagoon", "seafoam"] as const;

// Caixa de ferramentas: tags agrupadas por área e a nuvem de logos ao lado.
const Toolbox = () => {
  const { t } = useTranslation();
  const { l } = useLocalized();

  return (
    <section id="ferramentas" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <SectionHeader comment={sectionComment("toolbox", t("toolboxComment"))} title={t("toolboxTitle")} />
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-5">
            {toolbox.map((group, gi) => (
              <div key={group.name.pt}>
                <p className="font-mono text-xs uppercase tracking-widest text-mist">{l(group.name)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <Tag key={tag} tone={toneCycle[gi % toneCycle.length] ?? "seaglass"}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <TechCloud items={techCloud} />
        </div>
      </Reveal>
    </section>
  );
};

export default Toolbox;
