import { Link } from "react-router-dom"
import type { Project } from "../data/projects"
import { useLanguage } from "../i18n/language"

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage()
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-cards border border-graphite">
      <Link to={`/projetos/${project.slug}`} className="block h-56 w-full shrink-0 bg-carbon md:h-64 lg:h-36">
        {project.image ? (
          <img
            src={project.image}
            alt={t(project.imageAlt ?? "")}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-xl font-semibold text-smoke">{t(project.title)}</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 lg:p-4">
        <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-copper lg:text-[11px]">
          {t(project.eyebrow)}
        </p>
        <h3 className="mt-2 text-[22px] leading-tight lg:text-lg">
          <Link to={`/projetos/${project.slug}`} className="text-paper-white transition-colors hover:text-copper">
            {t(project.title)}
          </Link>
        </h3>

        {project.description && (
          <p className="mt-3 text-base text-bone lg:text-sm">{t(project.description)}</p>
        )}

        {project.note && <p className="mt-3 text-sm text-mist">{t(project.note)}</p>}

        {project.stack && (
          <ul className="mt-4 flex flex-wrap gap-2 lg:gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-tags border border-steel px-2.5 py-1 text-xs text-fog lg:px-2 lg:py-0.5 lg:text-[11px]"
              >
                {t(tech)}
              </li>
            ))}
          </ul>
        )}

        {project.stats && (
          <div className="mt-5 flex gap-6 border-t border-graphite pt-5 lg:mt-4 lg:gap-4 lg:pt-4">
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-semibold text-paper-white lg:text-lg">{t(stat.value)}</p>
                <p className="text-xs text-fog">{t(stat.label)}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6 lg:pt-4">
          <div className="flex flex-wrap items-center gap-3 lg:gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons border border-paper-white px-4 py-2 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black lg:px-3 lg:py-1.5 lg:text-xs"
            >
              {t("Ver no ar")}
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-buttons border border-steel px-4 py-2 text-sm font-medium text-fog transition-colors hover:border-paper-white hover:text-paper-white lg:px-3 lg:py-1.5 lg:text-xs"
              >
                {t("Código")}
              </a>
            )}
          </div>
          <Link
            to={`/projetos/${project.slug}`}
            className="mt-3 inline-block text-sm font-medium text-copper transition-colors hover:text-paper-white lg:text-xs"
          >
            {t("Detalhes →")}
          </Link>
        </div>
      </div>
    </article>
  )
}
