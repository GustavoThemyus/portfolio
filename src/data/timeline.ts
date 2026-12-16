export interface TimelineItem {
  period: string
  title: string
  place?: string
  description: string
  emphasis?: "normal" | "small"
  stats?: { value: string; label: string }[]
}

export const timelineItems: TimelineItem[] = [
  {
    period: "2026",
    title: "Garage64, Vestiarium e projetos próprios",
    description:
      "Mobile com IA, contas e CI, e back-end em Java no Vestiarium. Jan a dez de 2026.",
  },
  {
    period: "Mar a nov 2026",
    title: "Estagiário de Suporte Técnico",
    place: "Tely, João Pessoa",
    description:
      "Média de 30 chamados por dia (acesso à plataforma, autenticação, conectividade, configuração de ONU e roteadores, endereçamento IP). 90% resolvidos no primeiro nível, sem escalonamento, por análise de sinal de fibra óptica e reconfiguração de equipamento.",
    stats: [
      { value: "30", label: "chamados/dia" },
      { value: "90%", label: "no primeiro nível" },
    ],
  },
  {
    period: "Ago 2025 a mar 2026",
    title: "Estudo autodirigido em desenvolvimento web e mobile",
    description:
      "Período dedicado integralmente a JavaScript e TypeScript, aplicado no E-Commerce Full Stack (iniciado em out 2025) e no Garage64 (iniciado em jan 2026), ambos com histórico público no GitHub.",
  },
  {
    period: "Out 2024 a ago 2025",
    title: "Atendente",
    place: "A Fórmula Farmácia e Manipulação, João Pessoa",
    description:
      "Média de 20 clientes no balcão somados a 15 a 20 conversas simultâneas por WhatsApp no mesmo turno, conciliando atendimento presencial e remoto com organização de pedidos.",
  },
  {
    period: "2024 a 2027 (previsto)",
    title: "Bacharelado em Ciências da Computação",
    place: "UNIPÊ",
    description: "Idiomas: português nativo, inglês intermediário (B1), com leitura técnica de documentação e código.",
    emphasis: "small",
  },
]
