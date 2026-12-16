import AsciiArt from "./AsciiArt"
import { useLanguage } from "../i18n/language"
import { resumeFile } from "../i18n/resume"

export default function Hero() {
  const { lang, t } = useLanguage()
  return (
    <section className="relative overflow-hidden">
      <AsciiArt
        src="/images/creation-of-adam.jpg"
        cell={8}
        compactCell={3.5}
        compactSrc="/images/creation-of-adam-contrast.jpg"
        low={0.36}
        high={0.92}
        intensity={0.7}
        // narrow screens: the whole fresco as a band above the text; wide screens: full background
        className="pointer-events-none relative mt-[66px] aspect-[1600/726] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_85%,transparent)] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:[mask-image:linear-gradient(to_bottom,transparent_0%,black_16%,black_72%,transparent_100%)]"
      />

      {/* soft shade behind each text block, so the bright art doesn't compete with it */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_560px_300px_at_calc(50%_-_300px)_20%,rgba(8,8,10,0.7)_35%,transparent),radial-gradient(ellipse_560px_280px_at_calc(50%_-_300px)_90%,rgba(8,8,10,0.7)_35%,transparent)] lg:block"
        aria-hidden="true"
      />

      {/* wide screens: title up top, the rest at the bottom, so the middle of the fresco stays clear */}
      <div className="relative mx-auto flex max-w-[1216px] flex-col px-6 pt-4 pb-10 lg:min-h-[100svh] lg:justify-between lg:pt-28 lg:pb-16">
        <div>
          <p className="inline-block rounded-nav bg-obsidian/85 px-1.5 py-0.5 font-mono text-[13px] font-semibold tracking-[-0.02em] text-copper">
            {t("[ DESENVOLVEDOR ]")}
          </p>

          <h1 className="mt-4 max-w-xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] lg:max-w-2xl lg:text-[clamp(2.5rem,4.4vw,4rem)] text-paper-white [text-shadow:0_2px_24px_rgba(8,8,10,0.9)]">
            {lang === "en" ? (
              <>
                I build software that <span className="text-copper">works</span>, from database to screen.
              </>
            ) : (
              <>
                Construo software que <span className="text-copper">funciona</span>, do banco à tela.
              </>
            )}
          </h1>

          <div
            className="mt-5 h-px w-40"
            style={{ backgroundImage: "var(--gradient-gilded)" }}
            aria-hidden="true"
          />
        </div>

        <div className="mt-5 lg:mt-0">
          <p className="max-w-xl text-lg lg:max-w-md text-bone [text-shadow:0_1px_14px_rgba(8,8,10,1)]">
            {t(
              "Desenvolvedor em React, Next.js, Node.js, Java e TypeScript. Cinco projetos no ar, dois deles com domínio próprio, testes automatizados e deploy contínuo.",
            )}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="rounded-buttons bg-paper-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              {t("Ver projetos")}
            </a>
            <a
              href={resumeFile[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons border border-paper-white px-6 py-3 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
            >
              {t("Currículo")}
            </a>
          </div>

          <div className="mt-6 flex gap-6 text-sm text-fog">
            <a
              href="https://github.com/GustavoThemyus"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/gustavothemyus"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper-white"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <a
          href="#sobre"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-smoke transition-colors hover:text-fog lg:flex"
        >
          SCROLL
          <span className="h-8 w-px bg-gradient-to-b from-smoke to-transparent" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
