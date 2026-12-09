import { useLanguage, type Language } from "../i18n/language"

const options: { value: Language; label: string; name: string }[] = [
  { value: "pt", label: "PT", name: "Português" },
  { value: "en", label: "EN", name: "English" },
]

export default function LanguageSwitch() {
  const { lang, setLang } = useLanguage()

  return (
    <div role="group" aria-label="Idioma / Language" className="flex shrink-0 rounded-buttons border border-graphite bg-carbon p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          aria-label={option.name}
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
          className={`cursor-pointer rounded-buttons px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
            lang === option.value ? "bg-paper-white text-black" : "text-fog hover:text-paper-white"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
