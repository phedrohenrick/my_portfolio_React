import { useTranslation } from "react-i18next";
import LinkCard from "../../../../components/ui/LinkCard";
import Reveal from "../../../../components/ui/Reveal";
import SectionHeader from "../../../../components/ui/SectionHeader";
import { channels } from "../../../../data/bookshelf";
import { learningItems } from "../../../../data/learning";
import { useLocalized } from "../../../../hooks/useLocalized";
import { sectionComment } from "../../../../lib/sections";

// "Como me atualizo": onde estudo e, quando houver, os canais que recomendo.
const Learning = () => {
  const { t } = useTranslation();
  const { l } = useLocalized();

  return (
    <section id="estudos" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <SectionHeader
          comment={sectionComment("learning", t("learningComment"))}
          title={t("learningTitle")}
          subtitle={t("learningSubtitle")}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {learningItems.map((item) => (
            <LinkCard
              key={item.href}
              href={item.href}
              title={item.title}
              description={l(item.description)}
              logo={<img src={item.logo} alt={l(item.logoAlt)} className="h-full w-full object-contain" />}
            />
          ))}
        </div>

        {channels.length > 0 && (
          <div className="mt-8">
            <p className="font-mono text-xs uppercase tracking-widest text-mist">{t("shelfChannels")}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {channels.map((c) => (
                <LinkCard key={c.link} href={c.link} title={c.name} description={l(c.why)} />
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
};

export default Learning;
