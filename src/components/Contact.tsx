import AsciiArt from "./AsciiArt"
import Reveal from "./Reveal"
import { useLanguage } from "../i18n/language"

const handsMask = "radial-gradient(ellipse 70% 75% at 50% 50%, black 45%, transparent 100%)"

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contato" className="relative overflow-hidden">
      <AsciiArt
        src="/images/hands.jpg"
        cell={7}
        compactCell={3.5}
        compactSrc="/images/hands-contrast.jpg"
        low={0.38}
        high={0.92}
        intensity={0.8}
        className="pointer-events-none relative aspect-[1000/649] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto"
        style={{ maskImage: handsMask, WebkitMaskImage: handsMask }}
      />

      <div className="relative mx-auto flex max-w-[1216px] flex-col justify-center px-6 pt-2 pb-12 lg:min-h-[560px] lg:py-16">
        <Reveal className="mx-auto max-w-2xl rounded-cards border border-graphite bg-obsidian/80 px-6 py-10 text-center backdrop-blur-sm md:px-10">
          <h2 className="text-[clamp(2rem,4vw,3.25rem)]">{t("Vamos conversar.")}</h2>
          <p className="mt-4 text-base text-fog">
            {t(
              "Estou buscando minha primeira vaga como desenvolvedor júnior (web ou mobile). Se o seu time precisa de alguém que entrega e aprende rápido, fale comigo.",
            )}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:gustavothemyusflima@gmail.com"
              className="rounded-buttons bg-paper-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              gustavothemyusflima@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/gustavothemyus"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons border border-paper-white px-6 py-3 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/GustavoThemyus"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons border border-paper-white px-6 py-3 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
            >
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
