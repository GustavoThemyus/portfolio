import { Link } from "react-router-dom"
import { GitHubIcon, LinkedInIcon } from "./SocialIcons"
import LanguageSwitch from "./LanguageSwitch"
import { useLanguage } from "../i18n/language"
import { resumeFile } from "../i18n/resume"

const links = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#trajetoria", label: "Trajetória" },
  { href: "/#contato", label: "Contato" },
]

export default function Nav() {
  const { lang, t } = useLanguage()
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-graphite bg-obsidian/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-(--breakpoint-xl) items-center justify-between gap-3 px-6 py-3 lg:max-w-[1216px]">
        <Link to="/" className="text-base font-semibold whitespace-nowrap text-paper-white sm:text-lg">
          Gustavo<span className="hidden sm:inline"> Themyus</span>
        </Link>

        <ul className="hidden items-center md:flex lg:gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className="rounded-nav px-1.5 py-1.5 lg:px-2.5 text-sm text-fog transition-colors hover:text-paper-white"
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 lg:gap-2">
          <LanguageSwitch />
          <a
            href="https://github.com/GustavoThemyus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("GitHub de Gustavo Themyus")}
            className="p-1.5 text-fog transition-colors hover:text-paper-white"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/gustavothemyus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("LinkedIn de Gustavo Themyus")}
            className="p-1.5 text-fog transition-colors hover:text-paper-white"
          >
            <LinkedInIcon />
          </a>
          <a
            href={resumeFile[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-buttons border border-paper-white px-4 py-2 lg:px-5 lg:py-2.5 text-sm font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
          >
            {t("Currículo")}
          </a>
        </div>
      </nav>
    </header>
  )
}
