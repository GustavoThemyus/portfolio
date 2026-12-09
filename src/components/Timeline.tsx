import AsciiArt from "./AsciiArt"
import Reveal from "./Reveal"
import { timelineItems } from "../data/timeline"
import { useLanguage } from "../i18n/language"

const atlasMask = "radial-gradient(ellipse 46% 78% at 56% 44%, black 72%, transparent 100%)"

export default function Timeline() {
  const { t } = useLanguage()
  return (
    <section id="trajetoria" className="relative mx-auto max-w-[1216px] px-6 py-10 md:py-14">
      <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-fog">{t("[ TRAJETÓRIA ]")}</p>
      <h2 className="mt-3 max-w-2xl text-[clamp(2rem,4vw,3.25rem)]">{t("Trajetória")}</h2>

      <AsciiArt
        src="/images/atlas.jpg"
        cell={6}
        compactCell={4}
        fit="contain"
        low={0.3}
        high={0.95}
        intensity={0.8}
        className="pointer-events-none relative mt-6 h-[420px] w-full overflow-hidden lg:absolute lg:top-10 lg:right-0 lg:bottom-10 lg:mt-0 lg:h-auto lg:w-[440px]"
        style={{ maskImage: atlasMask, WebkitMaskImage: atlasMask }}
      />

      <ol className="relative mt-10 max-w-2xl border-l border-graphite">
        {timelineItems.map((item, index) => (
          <li key={item.title} className="relative pb-7 pl-8 last:pb-0">
            <span
              className="absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full bg-copper"
              aria-hidden="true"
            />
            <Reveal delay={index * 70}>
              <p className="text-xs font-semibold tracking-[-0.02em] text-fog">{t(item.period)}</p>
              <h3
                className={
                  item.emphasis === "small"
                    ? "mt-1 text-base font-medium text-silver"
                    : "mt-1 text-xl text-paper-white"
                }
              >
                {t(item.title)}
              </h3>
              {item.place && <p className="mt-0.5 text-sm text-mist">{t(item.place)}</p>}
              <p className="mt-1.5 text-sm text-bone">{t(item.description)}</p>
              {item.stats && (
                <div className="mt-2 flex gap-4">
                  {item.stats.map((stat) => (
                    <p key={stat.label} className="text-xs text-mist">
                      <span className="font-mono text-sm font-semibold text-silver">{t(stat.value)}</span> {t(stat.label)}
                    </p>
                  ))}
                </div>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
