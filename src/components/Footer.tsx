import { GitHubIcon, LinkedInIcon } from "./SocialIcons"
import { useLanguage } from "../i18n/language"

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-graphite bg-obsidian px-6 py-10">
      <div className="mx-auto flex max-w-[1216px] flex-col items-center gap-5 text-center text-sm text-fog md:flex-row md:justify-between md:text-left">
        <p>Gustavo Themyus, 2026.</p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/GustavoThemyus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("GitHub de Gustavo Themyus")}
            className="transition-colors hover:text-paper-white"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/gustavothemyus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("LinkedIn de Gustavo Themyus")}
            className="transition-colors hover:text-paper-white"
          >
            <LinkedInIcon />
          </a>
          <a
            href="/CV-GustavoThemyus.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-buttons border border-paper-white px-5 py-2.5 font-medium text-paper-white transition-colors hover:bg-paper-white hover:text-black"
          >
            {t("Currículo")}
          </a>
        </div>

        <p>{t("Feito com React, Vite e Tailwind.")}</p>
      </div>
      <p className="mx-auto mt-6 max-w-[1216px] text-center text-[11px] text-smoke md:text-left">
        {t(
          "Arte em domínio público: Michelangelo, A Criação de Adão (c. 1512); Busto de Aristófanes, Galeria Uffizi; Atlas, em Star Lore of All Ages (1911). Ícones de tecnologia: Simple Icons (CC0).",
        )}
      </p>
    </footer>
  )
}
