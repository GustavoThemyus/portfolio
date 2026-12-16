import { useEffect, useState, type ReactNode } from "react"
import { en } from "./en"
import { LanguageContext, type Language } from "./language"

const STORAGE_KEY = "lang"
const TITLE = "Gustavo Themyus, Desenvolvedor"
const DESCRIPTION =
  "Gustavo Themyus, desenvolvedor em React, Next.js, Node.js, Java e TypeScript. Cinco projetos no ar, com testes automatizados e deploy contínuo."

function savedLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt"
  } catch {
    return "pt"
  }
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(savedLanguage)

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR"
    document.title = lang === "en" ? en[TITLE] : TITLE
    document.querySelector('meta[name="description"]')?.setAttribute("content", lang === "en" ? en[DESCRIPTION] : DESCRIPTION)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* private mode: the choice just isn't remembered */
    }
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}
