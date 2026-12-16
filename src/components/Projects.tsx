import Reveal from "./Reveal"
import { projects } from "../data/projects"
import ProjectCard from "./ProjectCard"
import { useLanguage } from "../i18n/language"

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section id="projetos" className="mx-auto max-w-[1216px] px-6 py-10 md:py-14">
      <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-fog">{t("[ PROJETOS ]")}</p>
      <h2 className="mt-3 max-w-2xl text-[clamp(2rem,4vw,3.25rem)]">{t("Projetos")}</h2>

      <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:grid-cols-5">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 80} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
