import Reveal from "./Reveal"
import { statusItems } from "../data/status"
import { useLanguage } from "../i18n/language"

export default function StatusPanel() {
  const { t } = useLanguage()
  return (
    <section className="mx-auto max-w-[1216px] px-6 pb-10">
      <Reveal className="bracket-panel rounded-cards border border-graphite bg-onyx p-5 md:p-6">
        <span className="bracket-bl" />
        <span className="bracket-br" />

        <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-fog">[ STATUS ]</p>

        <div
          className="mt-3 h-[2px] w-full max-w-[160px]"
          style={{ backgroundImage: "var(--gradient-gilded)" }}
          aria-hidden="true"
        />

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          {statusItems.map((item) => (
            <div key={item.label}>
              <dt className="sr-only">{t(item.label)}</dt>
              <dd className="font-mono text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold text-paper-white">
                {item.value}
              </dd>
              <p className="mt-1 text-sm text-fog">{t(item.label)}</p>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
