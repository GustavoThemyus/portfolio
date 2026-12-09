import { createContext, useContext } from "react"
import { en } from "./en"

export type Language = "pt" | "en"

export const LanguageContext = createContext<{ lang: Language; setLang: (lang: Language) => void }>({
  lang: "pt",
  setLang: () => {},
})

export function useLanguage() {
  const { lang, setLang } = useContext(LanguageContext)
  // the Portuguese text is the key, so content stays readable where it is written
  const t = (text: string) => (lang === "en" ? (en[text] ?? text) : text)
  return { lang, setLang, t }
}
