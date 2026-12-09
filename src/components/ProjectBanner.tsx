import AsciiArt from "./AsciiArt"
import type { Project } from "../data/projects"
import { useLanguage } from "../i18n/language"

const backdropMask = "radial-gradient(ellipse 70% 90% at 75% 50%, black 30%, transparent 85%)"

export default function ProjectBanner({ project }: { project: Project }) {
  const { t } = useLanguage()
  const banner = project.banner
  if (!banner) return null

  return (
    <div className="relative overflow-hidden rounded-cards border border-graphite bg-onyx">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 78% 50%, rgba(204,126,68,0.16), transparent 70%), radial-gradient(ellipse 40% 60% at 10% 100%, rgba(255,240,204,0.05), transparent 70%)",
        }}
        aria-hidden="true"
      />
      {banner.ascii && (
        <AsciiArt
          src={banner.src}
          cell={7}
          low={0.25}
          high={0.95}
          intensity={0.35}
          className="pointer-events-none absolute inset-0"
          style={{ maskImage: backdropMask, WebkitMaskImage: backdropMask }}
        />
      )}

      <div className="relative grid items-center gap-10 p-6 md:grid-cols-[1fr_1.1fr] md:p-10 lg:p-12">
        <div>
          <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-copper">{t(project.eyebrow)}</p>
          <h1 className="mt-2 text-[clamp(2rem,5vw,3.5rem)] leading-tight text-paper-white">{t(project.title)}</h1>
          <div
            className="mt-4 h-px w-32"
            style={{ backgroundImage: "var(--gradient-gilded)" }}
            aria-hidden="true"
          />
          {project.description && <p className="mt-4 text-base text-fog md:text-lg">{t(project.description)}</p>}
          {project.note && <p className="mt-3 text-sm text-mist">{t(project.note)}</p>}
          <ul className="mt-6 flex flex-wrap gap-2">
            {banner.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-tags border border-copper/40 bg-obsidian/60 px-3 py-1 font-mono text-xs text-bone"
              >
                {t(chip)}
              </li>
            ))}
          </ul>
        </div>

        <figure className="md:justify-self-end">
          <div
            className="rounded-cards p-px shadow-[0_24px_80px_-20px_rgba(204,126,68,0.45)] md:-rotate-2"
            style={{ backgroundImage: "var(--gradient-gilded)" }}
          >
            <div className="bracket-panel overflow-hidden rounded-cards bg-obsidian">
              <span className="bracket-bl" />
              <span className="bracket-br" />
              <img src={banner.src} alt={t(banner.alt)} decoding="async" className="block max-h-[340px] w-full object-contain" />
            </div>
          </div>
          <figcaption className="mt-4 font-mono text-[11px] tracking-[0.04em] text-fog md:text-right">
            <span className="text-copper">{t("[ RECORTE ]")}</span> {t(banner.caption)}
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
