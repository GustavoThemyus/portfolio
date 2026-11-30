import AsciiArt from "./AsciiArt"
import Reveal from "./Reveal"

const paragraphs = [
  {
    heading: "Quem sou",
    text: "Tenho 19 anos, moro em João Pessoa e sou desenvolvedor júnior focado em web e mobile. Escrevo em JavaScript e TypeScript com React, Next.js, React Native, Node.js e PostgreSQL.",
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
  return (
    <section id="sobre" className="mx-auto max-w-[1216px] px-6 py-10 md:py-14">
      <div className="flex flex-col items-center text-center">
        <div
          className="w-[280px] rounded-cards p-px md:w-[340px]"
          style={{ backgroundImage: "var(--gradient-gilded)" }}
        >
          <div className="bracket-panel relative overflow-hidden rounded-cards bg-onyx">
            <span className="bracket-bl" />
            <span className="bracket-br" />
            <AsciiArt
              src="/photos/gustavo.jpg"
              cell={5}
              denseCell={4}
              zoom={1.3}
              focusY={0.38}
              low={0.08}
              high={0.71}
              gamma={0.85}
              label="Retrato de Gustavo Themyus desenhado com caracteres"
              className="aspect-[4/5] w-full"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ boxShadow: "inset 0 0 28px 6px rgba(4, 4, 6, 0.7)" }}
              aria-hidden="true"
            />
          </div>
        </div>
        <h2 className="mt-8 text-[clamp(2.5rem,6vw,4.5rem)]">Sobre mim</h2>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {paragraphs.map((p, index) => (
          <Reveal key={p.heading} delay={index * 70} className="border-l border-graphite pl-5">
            <h3 className="font-sans text-base font-semibold text-paper-white">{p.heading}</h3>
            <p className="mt-1.5 text-base text-bone">{p.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={280} className="bracket-panel mt-8 rounded-cards border border-graphite bg-onyx p-6">
        <span className="bracket-bl" />
        <span className="bracket-br" />
        <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-copper">[ O QUE ME MOVE ]</p>
        <p className="mt-3 max-w-2xl text-base text-bone">
          Competência técnica de verdade. Quero ser o tipo de profissional que entrega o que promete, com código que
          outra pessoa consegue ler e manter. Meu objetivo agora é a primeira vaga como desenvolvedor, em uma equipe
          onde eu aprenda rápido, entregue valor e cresça até assumir responsabilidade técnica maior. No longo prazo,
          quero construir produtos próprios.
        </p>
      </Reveal>
    </section>
  )
}
