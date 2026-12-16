import { Link, Navigate, useParams } from "react-router-dom"
import Gallery from "../components/Gallery"
import ProjectSections from "../components/ProjectSections"
import ProjectBanner from "../components/ProjectBanner"
import Reveal from "../components/Reveal"
import { projects } from "../data/projects"
import { useLanguage } from "../i18n/language"

export default function ProjectPage() {
  const { t } = useLanguage()
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <section className="mx-auto max-w-[1216px] px-6 py-16 md:py-20">
      <Link
        to="/#projetos"
        className="inline-flex items-center gap-2 rounded-buttons border border-steel px-4 py-2 text-sm text-fog transition-colors hover:border-paper-white hover:text-paper-white"
      >
        {t("← Catálogo")}
      </Link>

      <Reveal className="mt-8" delay={60}>
        <ProjectBanner project={project} />
      </Reveal>

      <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        {project.highlights && (
          <Reveal delay={160}>
            <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-fog">{t("[ DESTAQUES ]")}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-base text-bone">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={220}>
          {project.stack && (
            <div>
              <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-fog">[ STACK ]</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-tags border border-steel px-2.5 py-1 text-xs text-fog">
                    {t(tech)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.stats && (
            <div className="mt-6 flex gap-6 border-t border-graphite pt-6">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl font-semibold text-paper-white">{t(stat.value)}</p>
                  <p className="text-xs text-fog">{t(stat.label)}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-buttons bg-paper-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              {t("Ver no ar")}
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-buttons border border-paper-white px-6 py-3 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
              >
                {t("Código")}
              </a>
            )}
          </div>
        </Reveal>
      </div>

      {project.sections && <ProjectSections sections={project.sections} />}

      {project.gallery && project.gallery.length > 0 && (
        <Reveal className="mt-14">
          <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-fog">{t("[ GALERIA ]")}</p>
          <div className="mt-4">
            <Gallery images={project.gallery} layout={project.galleryLayout} />
          </div>
        </Reveal>
      )}
    </section>
  )
}
