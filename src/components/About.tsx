import AsciiArt from "./AsciiArt"
import Reveal from "./Reveal"
import { useLanguage } from "../i18n/language"

// fades the shoulders and the lower torso into the page
const portraitMask = "radial-gradient(ellipse 58% 70% at 50% 36%, black 62%, transparent 100%)"

const paragraphs = [
  {
    heading: "Quem sou",
    text: "Tenho 19 anos, moro em João Pessoa e sou desenvolvedor júnior focado em web e mobile. Escrevo em JavaScript e TypeScript com React, Next.js, React Native, Node.js e PostgreSQL. No back-end, também uso Java com Spring Boot.",
  },
  {
    heading: "O que faço",
    text: "Construo aplicações completas, da modelagem do banco e da API até a interface e o deploy. Gosto de separar camadas, escrever testes que de fato pegam defeito e deixar o histórico do Git contar a história do projeto.",
  },
  {
    heading: "De onde venho",
    text: "Comecei no atendimento ao público numa farmácia, passei pelo suporte técnico de um provedor de internet, onde aprendi a diagnosticar problema de verdade sob pressão, e depois dediquei um período inteiro ao estudo de JavaScript e TypeScript, aplicado nos projetos que estão aqui.",
  },
  {
    heading: "Como trabalho",
    text: "Uso Claude no desenvolvimento, sempre revisando o código gerado e validando com testes automatizados. Comecei o Garage64 em modo mentor, escrevendo parte do código eu mesmo, e as regras de trabalho com a IA ficam versionadas no repositório.",
  },
]

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="sobre" className="mx-auto max-w-[1216px] px-6 py-10 md:py-14">
      <div className="relative flex h-[400px] flex-col items-center justify-end pb-[40px] text-center md:h-[620px] md:pb-[72px]">
        <AsciiArt
          src="/photos/gustavo-recorte.jpg"
          cell={5}
          denseCell={4}
          fit="contain"
          focusY={0}
          low={0.08}
          high={0.66}
          gamma={0.85}
          label={t("Retrato de Gustavo Themyus desenhado com caracteres")}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[calc(100%+48px)] max-w-[600px] -translate-x-1/2"
          style={{ maskImage: portraitMask, WebkitMaskImage: portraitMask }}
        />
        <h2 className="relative text-[clamp(2.5rem,6vw,4.5rem)] [text-shadow:0_2px_28px_rgba(8,8,10,0.95)]">
          {t("Sobre mim")}
        </h2>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {paragraphs.map((p, index) => (
          <Reveal key={p.heading} delay={index * 70} className="border-l border-graphite pl-5">
            <h3 className="font-sans text-base font-semibold text-paper-white">{t(p.heading)}</h3>
            <p className="mt-1.5 text-base text-bone">{t(p.text)}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={280} className="bracket-panel mt-8 rounded-cards border border-graphite bg-onyx p-6">
        <span className="bracket-bl" />
        <span className="bracket-br" />
        <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-copper">{t("[ O QUE ME MOVE ]")}</p>
        <p className="mt-3 max-w-2xl text-base text-bone">
          {t(
            "Competência técnica de verdade. Quero ser o tipo de profissional que entrega o que promete, com código que outra pessoa consegue ler e manter. Meu objetivo agora é a primeira vaga como desenvolvedor, em uma equipe onde eu aprenda rápido, entregue valor e cresça até assumir responsabilidade técnica maior. No longo prazo, quero construir produtos próprios.",
          )}
        </p>
      </Reveal>
    </section>
  )
}
