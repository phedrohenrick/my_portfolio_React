import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import Avatar from "../../../../assets/images/Avatar1.png";
import Icon from "../../../../components/ui/Icon";
import LangToggle from "../../../../components/ui/LangToggle";
import OceanWaves from "../../../../components/ui/OceanWaves";
import { social } from "../../../../data/social";
import { useHeroSnap } from "./useHeroSnap";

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

  const reduce = useReducedMotion();
  // Progresso de saída do hero: 0 no topo da página, 1 quando ele sai da tela.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  // A roda do mouse anda em degraus; a mola deixa a maré e o texto seguirem com uma leve inércia.
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5, restDelta: 0.0005 });
  // O conteúdo sobe na frente, mais rápido que a página, e some primeiro.
  const contentY = useTransform(progress, [0, 0.5], [0, -220]);
  const contentOpacity = useTransform(progress, [0, 0.32], [1, 0]);
  // Logo atrás vem a maré: as ondas sobem e terminam de cobrir o hero quando ele está quase saindo da tela.
  const tide = useTransform(progress, [0.05, 0.88], [0, 1]);
  // Um gesto para baixo vai direto à próxima seção; nunca para no meio da maré.
  useHeroSnap(sectionRef, !reduce);

  // Espaço livre entre o fim do texto e a base do topo: as ondas, em repouso, não passam dele.
  const contentRef = useRef<HTMLDivElement>(null);
  const [waveBand, setWaveBand] = useState<number>();
  useEffect(() => {
    const section = sectionRef.current;
    const grid = contentRef.current;
    if (!section || !grid) return;
    // Posição pelo layout (offsetTop), que não muda com as animações de entrada e de rolagem.
    const topIn = (el: HTMLElement) => {
      let y = 0;
      for (let n: HTMLElement | null = el; n && n !== section; n = n.offsetParent as HTMLElement | null)
        y += n.offsetTop;
      return y;
    };
    const measure = () => {
      const bottom = Math.max(
        ...[...grid.children].map((c) => topIn(c as HTMLElement) + (c as HTMLElement).offsetHeight),
      );
      setWaveBand(Math.max(0, Math.round(section.offsetHeight - bottom - 28)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    ro.observe(grid);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="relative flex min-h-screen flex-col overflow-hidden bg-[#013f47] text-white">
        {/* Ondas por cima do conteúdo: ao subir, cobrem o que ficou para trás. */}
        <OceanWaves
          rise={reduce ? undefined : tide}
          maxBand={reduce ? undefined : waveBand}
          className={
            reduce ? "absolute inset-x-0 bottom-0 z-10 h-[420px] w-full" : "absolute inset-0 z-10 h-full w-full"
          }
        />
        <motion.div
          className="relative flex flex-1 flex-col"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            className="relative flex flex-1 flex-col"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex w-full items-start justify-between px-4 pt-6 md:px-6 md:pt-5">
              <a href="#top" aria-label={t("logoAria")} className="font-sans leading-none text-white no-underline">
                <span className="block text-sm font-medium tracking-wide">phedro</span>
                <span className="block text-3xl font-bold tracking-tight">henrick</span>
              </a>
              <LangToggle />
            </div>

            <div
              ref={contentRef}
              className="relative mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-10 px-4 pb-48 pt-12 md:grid-cols-[auto_1fr] md:gap-16 md:px-8 md:pb-56 md:pt-8 lg:gap-24"
            >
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
                    <Trans
                      i18nKey="heroPitch"
                      components={{
                        tdc: (
                          <HeroLink
                            href={social.tdc}
                            icon={<img src="/images/tdc.png" alt="" className="h-[1.15em] w-auto" />}
                          />
                        ),
                      }}
                    />
                  </p>
                  <p>
                    <Trans
                      i18nKey="heroJourney"
                      components={{
                        linkedin: <HeroLink href={social.linkedin} icon={<Icon name="linkedin" size={16} />} />,
                      }}
                    />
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
          </motion.div>
        </motion.div>
      </section>
      <div aria-hidden="true" className="h-10 bg-gradient-to-b from-[#eef7f7] to-foam" />
    </>
  );
};

export default Hero;
