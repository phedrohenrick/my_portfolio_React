import { Fragment, type ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import Avatar from "../../../../assets/images/Avatar1.png";
import Icon from "../../../../components/ui/Icon";
import LangToggle from "../../../../components/ui/LangToggle";
import OceanWaves from "../../../../components/ui/OceanWaves";
import { social } from "../../../../data/social";

// Link do texto do topo: ícone da marca + nome em laranja, sem negrito. O conteúdo vem da tradução, pelo <Trans>.
const HeroLink = ({ href, icon, children }: { href: string; icon: ReactNode; children?: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="whitespace-nowrap font-normal text-buoy underline-offset-4 transition-colors hover:text-buoy-light hover:underline"
  >
    <span aria-hidden="true" className="mr-1.5 inline-block align-[-0.15em]">
      {icon}
    </span>
    {children}
  </a>
);

const Hero = () => {
  const { t } = useTranslation();

  const socials = [
    { name: "github", href: social.github, label: "GitHub" },
    { name: "instagram", href: social.instagram, label: "Instagram" },
  ] as const;

  return (
    <>
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#013f47] text-white">
        <OceanWaves className="absolute inset-x-0 bottom-0 h-[420px] w-full" />
        <div className="relative flex w-full items-start justify-between px-4 pt-6 md:px-6 md:pt-5">
          <a href="#top" aria-label={t("logoAria")} className="font-sans leading-none text-white no-underline">
            <span className="block text-sm font-medium tracking-wide">phedro</span>
            <span className="block text-3xl font-bold tracking-tight">henrick</span>
          </a>
          <LangToggle />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-10 px-4 pb-48 pt-12 md:grid-cols-[auto_1fr] md:gap-16 md:px-8 md:pb-56 md:pt-8 lg:gap-24">
          {/* Mobile: foto ao lado do nome. Desktop: foto grande com o nome embaixo, como na ref. 2 */}
          <div className="flex items-center gap-5 md:flex-col md:gap-6 md:text-center">
            <img
              src={Avatar}
              alt={t("heroPhotoAlt")}
              className="aspect-[4/5] w-24 shrink-0 rounded-[20px] object-cover object-top shadow-2xl shadow-black/40 sm:w-32 md:w-52 md:rounded-[24px] lg:w-60"
            />
            <div>
              <p className="font-mono text-sm text-white/80 md:text-base">{t("heroGreeting")}</p>
              <h1 className="mt-1 font-sans text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Phedro Henrick
              </h1>
              <p className="mt-2 font-mono text-sm text-white/70 md:mx-auto md:max-w-[26rem] md:text-base">
                {/* A linha só quebra entre os itens, nunca no meio de "spring boot". */}
                {t("heroRole")
                  .split(" · ")
                  .map((item, i, all) => (
                    <Fragment key={item}>
                      <span className="whitespace-nowrap">
                        {item}
                        {i < all.length - 1 && " ·"}
                      </span>{" "}
                    </Fragment>
                  ))}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="max-w-xl space-y-6 font-mono text-[15px] font-light leading-loose text-white/90 md:text-base md:leading-loose">
              <p>
                <Trans i18nKey="heroPitch" components={{
                    tdc: <HeroLink href={social.tdc} icon={<img src="/images/tdc.png" alt="" className="h-[1.15em] w-auto" />} />,
                  }} />
              </p>
              <p>
                <Trans i18nKey="heroJourney" components={{ linkedin: <HeroLink href={social.linkedin} icon={<Icon name="linkedin" size={16} />} /> }} />
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="text-white/80 hover:text-white"
                >
                  <Icon name={s.name} size={24} />
                </a>
              ))}
            </div>

            <p className="mt-8 font-mono text-xs uppercase tracking-widest text-white/60">{t("coords")}</p>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="h-10 bg-gradient-to-b from-[#eef7f7] to-foam" />
    </>
  );
};

export default Hero;
