import AsciiArt from "./AsciiArt"

export default function Hero() {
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

      {/* soft shade behind the text, so the bright art doesn't compete with it */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_520px_380px_at_calc(50%_-_300px)_52%,rgba(8,8,10,0.85)_35%,transparent)] lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-[1216px] flex-col justify-center px-6 pt-4 pb-10 lg:min-h-[88vh] lg:pt-28 lg:pb-20">
        <div>
          <p className="inline-block rounded-nav bg-obsidian/85 px-1.5 py-0.5 font-mono text-[13px] font-semibold tracking-[-0.02em] text-copper">
            [ DESENVOLVEDOR ]
          </p>

          <h1 className="mt-4 max-w-xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] text-paper-white [text-shadow:0_2px_24px_rgba(8,8,10,0.9)]">
            Construo software que <span className="text-copper">funciona</span>, do banco à tela.
          </h1>

          <div
            className="mt-5 h-px w-40"
            style={{ backgroundImage: "var(--gradient-gilded)" }}
            aria-hidden="true"
          />

          <p className="mt-5 max-w-xl text-lg text-bone [text-shadow:0_1px_14px_rgba(8,8,10,1)]">
            Desenvolvedor em React, Next.js, Node.js e TypeScript. Quatro projetos no ar, dois deles com domínio
            próprio, testes automatizados e deploy contínuo.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="rounded-buttons bg-paper-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Ver projetos
            </a>
            <a
              href="/CV-GustavoThemyus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons border border-paper-white px-6 py-3 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
            >
              Currículo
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

      {/* on wide screens: low and aligned with the container edge, so the Creator stays visible */}
      <div className="relative mx-auto mb-10 w-[280px] lg:absolute lg:right-[max(2rem,calc(50%-584px))] lg:bottom-8 lg:mb-0 lg:w-[220px] xl:w-[250px]">
        <div className="rounded-cards p-px" style={{ backgroundImage: "var(--gradient-gilded)" }}>
          <div className="bracket-panel relative overflow-hidden rounded-cards bg-onyx">
            <span className="bracket-bl" />
            <span className="bracket-br" />
            <AsciiArt
              src="/photos/gustavo.jpg"
              cell={5}
              denseCell={4}
              zoom={1.3}
              focusY={0.38}
              low={0.08}
              high={0.71}
              gamma={0.85}
              label="Retrato de Gustavo Themyus desenhado com caracteres"
              className="aspect-[4/5] w-full"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ boxShadow: "inset 0 0 28px 6px rgba(4, 4, 6, 0.7)" }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
