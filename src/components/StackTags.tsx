import {
  siClaude,
  siCloudflareworkers,
  siCss,
  siDocker,
  siExpo,
  siExpress,
  siGit,
  siGithubactions,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRender,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from "simple-icons"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import AsciiArt from "./AsciiArt"
import Reveal from "./Reveal"
import { drawIonicColumn } from "./ionicColumn"
import { useLanguage } from "../i18n/language"

interface Tech {
  name: string
  short?: string
  icon: SimpleIcon
  badge?: string
}

const pillars: { height: string; items: Tech[] }[] = [
  {
    height: "100%",
    items: [
      { name: "React", icon: siReact },
      { name: "Next.js (App Router)", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
    ],
  },
  {
    height: "76%",
    items: [
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS3", icon: siCss },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    height: "62%",
    items: [
      { name: "React Native", icon: siReact, badge: "RN" },
      { name: "Expo", icon: siExpo },
      { name: "Vite", icon: siVite },
    ],
  },
  {
    height: "62%",
    items: [
      { name: "Java", icon: siOpenjdk },
      { name: "Spring Boot", icon: siSpringboot },
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
    ],
  },
  {
    height: "76%",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Supabase (RLS)", icon: siSupabase },
      { name: "MySQL", icon: siMysql },
    ],
  },
  {
    height: "100%",
    items: [
      { name: "Docker Compose", icon: siDocker },
      { name: "Git", icon: siGit },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Cloudflare Workers", icon: siCloudflareworkers },
    ],
  },
]

const floor: Tech[] = [
  { name: "Vercel", icon: siVercel },
  { name: "Render", icon: siRender },
  { name: "API do Gemini", icon: siGooglegemini },
  { name: "Claude (desenvolvimento assistido, regras versionadas, revisão de código)", short: "Claude", icon: siClaude },
]

const others = [
  "SQL",
  "Context API",
  "API REST",
  "JWT",
  "bcrypt",
  "RBAC",
  "DDD",
  "Vercel Functions",
  "Spring Security",
  "Spring Data JPA",
  "JUnit",
  "Testcontainers",
  "Flyway",
  "TanStack Query",
  "React Hook Form",
  "Zod",
  "ONNX Runtime Web",
  "PWA",
  "Neon",
  "Cloudflare Workers AI",
  "Modelagem relacional",
  "CI/CD",
  "Supertest",
  "Testes de integração",
  "Scrum",
  "Troubleshooting",
  "TCP/IP",
  "Fibra óptica (GPON/FTTH)",
  "ONU e roteadores",
]

const columnMask = "linear-gradient(to bottom, black 70%, transparent 100%)"
const bustMask = "linear-gradient(to bottom, black 65%, transparent 100%)"

// the bust that stands between the two colonnades
function Bust({ className }: { className: string }) {
  return (
    <AsciiArt
      src="/images/bust.jpg"
      cell={5}
      fit="contain"
      low={0.12}
      high={0.9}
      className={`pointer-events-none ${className}`}
      style={{ maskImage: bustMask, WebkitMaskImage: bustMask }}
    />
  )
}

type Side = "left" | "right" | "top"

const labelPosition: Record<Side, string> = {
  right: "left-full top-1/2 ml-3 -translate-y-1/2",
  left: "right-full top-1/2 mr-3 -translate-y-1/2",
  top: "bottom-full left-1/2 mb-3 -translate-x-1/2",
}

// hover and keyboard focus show the name; touch screens have neither, so a tap toggles it
function TechTile({ tech, side }: { tech: Tech; side: Side }) {
  const { t } = useLanguage()
  const name = t(tech.short ?? tech.name)
  const [open, setOpen] = useState(false)
  const itemRef = useRef<HTMLLIElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const closeOutside = (e: PointerEvent) => {
      if (!itemRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", closeOutside)
    return () => document.removeEventListener("pointerdown", closeOutside)
  }, [open])

  // nudge a centred label back inside the screen for tiles near its edges
  useLayoutEffect(() => {
    const label = labelRef.current
    if (!label || side !== "top") return
    label.style.marginLeft = ""
    if (!open) return
    const { left, right } = label.getBoundingClientRect()
    const max = document.documentElement.clientWidth - 8
    const shift = left < 8 ? 8 - left : right > max ? max - right : 0
    if (shift) label.style.marginLeft = `${shift}px`
  }, [open, side])

  return (
    <li ref={itemRef} className={`group relative ${open ? "z-30" : ""}`}>
      <button
        type="button"
        aria-label={t(tech.name)}
        onClick={() => setOpen((value) => !value)}
        onBlur={() => setOpen(false)}
        className={`relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl border-2 bg-onyx/90 shadow-[0_0_0_1px_rgba(8,8,10,0.8)] transition-colors outline-none hover:border-copper focus-visible:border-copper lg:h-16 lg:w-16 ${open ? "border-copper" : "border-slate"}`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-7 w-7 transition-colors group-hover:fill-copper group-has-focus-visible:fill-copper lg:h-8 lg:w-8 ${open ? "fill-copper" : "fill-silver"}`}
          aria-hidden="true"
        >
          <path d={tech.icon.path} />
        </svg>
        {tech.badge && (
          <span className="absolute right-1 bottom-0.5 font-mono text-[9px] font-semibold text-copper">{tech.badge}</span>
        )}
      </button>
      <span
        ref={labelRef}
        className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-nav border border-graphite bg-obsidian px-2 py-1 font-mono text-xs text-bone transition-opacity group-hover:opacity-100 group-has-focus-visible:opacity-100 ${open ? "opacity-100" : "opacity-0"} ${labelPosition[side]}`}
        aria-hidden="true"
      >
        {name}
      </span>
    </li>
  )
}

export default function StackTags() {
  const { t } = useLanguage()
  const all = [...pillars.flatMap((p) => p.items), ...floor]

  return (
    <section className="mx-auto max-w-[1216px] px-6 py-10 md:py-14">
      <div className="relative hidden h-[640px] lg:block">
        <Bust className="absolute top-[140px] left-1/2 h-[260px] w-[250px] -translate-x-1/2 xl:top-[150px] xl:h-[380px] xl:w-[320px]" />

        <div className="absolute inset-0 flex items-end justify-between">
          {[pillars.slice(0, 3), pillars.slice(3)].map((group, side) => (
            <div key={side} className="flex h-full items-end gap-10 xl:gap-14">
          {group.map((pillar, i) => {
            const index = side * 3 + i
            return (
            <div
              key={index}
              className="relative flex w-[104px] justify-center hover:z-10 focus-within:z-10"
              style={{ height: pillar.height }}
            >
              <AsciiArt
                draw={drawIonicColumn}
                cell={5}
                low={0.08}
                high={1}
                intensity={0.95}
                className="pointer-events-none absolute inset-0"
                style={{ maskImage: columnMask, WebkitMaskImage: columnMask }}
              />
              <Reveal delay={index * 80} className="relative pt-[18%]">
                <ul className="flex flex-col items-center gap-2">
                  {pillar.items.map((tech) => (
                    <TechTile key={tech.name} tech={tech} side={side === 0 ? "right" : "left"} />
                  ))}
                </ul>
              </Reveal>
            </div>
            )
          })}
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-6 text-center">
          <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-fog">[ STACK ]</p>
          <h2 className="mt-3 text-[clamp(2.5rem,5vw,4.5rem)] text-copper [text-shadow:0_0_32px_rgba(204,126,68,0.35)]">
            Stack
          </h2>
        </div>

        <Reveal delay={480} className="absolute inset-x-0 bottom-6 flex justify-center">
          <ul className="flex gap-6">
            {floor.map((tech) => (
              <TechTile key={tech.name} tech={tech} side="top" />
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="lg:hidden">
        <p className="font-mono text-[13px] font-semibold tracking-[-0.02em] text-fog">[ STACK ]</p>
        <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)]">Stack</h2>
        <Bust className="relative mx-auto mt-6 h-[320px] w-full max-w-[320px]" />
        <Reveal className="mt-8">
          <ul className="flex flex-wrap gap-3">
            {all.map((tech) => (
              <TechTile key={tech.name} tech={tech} side="top" />
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-fog">{t("[ TAMBÉM ]")}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {others.map((item) => (
            <li key={item} className="rounded-tags border border-steel px-2.5 py-1 font-mono text-xs text-fog">
              {t(item)}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
