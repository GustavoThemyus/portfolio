import Reveal from "./Reveal"
import type { ProjectSection } from "../data/projects"
import { useLanguage } from "../i18n/language"

export default function ProjectSections({ sections }: { sections: ProjectSection[] }) {
  const { t } = useLanguage()

  return (
    <div className="mt-14 grid gap-4 md:grid-cols-2">
      {sections.map((section) => {
        const List = section.ordered ? "ol" : "ul"
        // tables and stories need the whole row
        const wide = section.table || section.paragraphs
        return (
          <Reveal
            key={section.title}
            className={`rounded-cards border border-graphite bg-onyx p-6 ${wide ? "md:col-span-2" : ""}`}
          >
            <h2 className="font-mono text-[12px] font-semibold tracking-[0.08em] text-copper">
              [ {t(section.title).toUpperCase()} ]
            </h2>
            {section.note && <p className="mt-2 text-xs text-mist">{t(section.note)}</p>}

            {section.paragraphs?.map((text) => (
              <p key={text} className="mt-4 max-w-3xl text-base text-bone">
                {t(text)}
              </p>
            ))}

            {section.items && (
              <List className={`mt-4 flex flex-col gap-2.5 ${section.ordered ? "list-decimal pl-5 marker:text-copper" : ""}`}>
                {section.items.map((item) => (
                  <li key={item} className={`text-sm text-bone ${section.ordered ? "pl-1" : "flex gap-3"}`}>
                    {!section.ordered && (
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    )}
                    <span>{t(item)}</span>
                  </li>
                ))}
              </List>
            )}

            {section.table && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-bone">
                  <thead>
                    <tr className="border-b border-slate">
                      {section.table.head.map((cell, i) => (
                        <th key={i} scope="col" className="py-2 pr-4 font-medium text-paper-white">
                          {t(cell)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-graphite align-top last:border-0">
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="py-2.5 pr-4 font-medium text-mist">
                              {t(cell)}
                            </th>
                          ) : (
                            <td key={i} className="py-2.5 pr-4">
                              {t(cell)}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Reveal>
        )
      })}
    </div>
  )
}
