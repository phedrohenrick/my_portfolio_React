import { useTranslation } from "react-i18next";
import Reveal from "../../../../components/ui/Reveal";
import Rich from "../../../../components/ui/Rich";
import SectionHeader from "../../../../components/ui/SectionHeader";
import { aboutParagraphs, aboutPhoto } from "../../../../data/about";
import { useLocalized } from "../../../../hooks/useLocalized";
import { sectionComment } from "../../../../lib/sections";

const About = () => {
  const { t } = useTranslation();
  const { l } = useLocalized();

  return (
    <section id="sobre" className="mx-auto w-full max-w-6xl px-4 md:px-8 py-16 md:py-24">
      <Reveal>
        <SectionHeader comment={sectionComment("about", t("aboutComment"))} title={t("aboutTitle")} />
        <div className={aboutPhoto ? "grid items-center gap-8 md:grid-cols-2 md:gap-12" : ""}>
          <div className="space-y-6 font-mono text-base leading-8 text-abyss">
            {aboutParagraphs.map((p, i) => (
              <p key={i}>
                <Rich text={l(p)} />
              </p>
            ))}
          </div>
          {aboutPhoto && (
            <img
              src={aboutPhoto.src}
              alt={l(aboutPhoto.alt)}
              className="w-full rounded-2xl border border-line object-cover shadow-[0_8px_24px_rgba(1,44,50,0.10)]"
            />
          )}
        </div>
      </Reveal>
    </section>
  );
};

export default About;
