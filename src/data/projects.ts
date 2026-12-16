export interface ProjectStat {
  value: string
  label: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface ProjectBanner {
  src: string
  alt: string
  caption: string
  chips: string[]
  ascii?: boolean
}

export interface ProjectSection {
  title: string
  note?: string
  paragraphs?: string[]
  items?: string[]
  ordered?: boolean
  table?: { head: string[]; rows: string[][] }
}

export interface Project {
  slug: string
  eyebrow: string
  title: string
  description?: string
  stack?: string[]
  stats?: ProjectStat[]
  highlights?: string[]
  sections?: ProjectSection[]
  image?: string
  imageAlt?: string
  banner?: ProjectBanner
  gallery?: GalleryImage[]
  galleryLayout?: "phone" | "wide"
  liveUrl: string
  repoUrl?: string
  note?: string
}

export const projects: Project[] = [
  {
    "slug": "vestiarium",
    "banner": {
      "src": "/prints/banners/vestiarium.webp",
      "alt": "Tela de escolha do look, com a IA sugerindo o Dia de escritório e explicando o motivo",
      "caption": "A IA escolhe o look do dia e explica o motivo",
      "chips": [
        "128 testes no back-end",
        "58 rotas na API",
        "Recorte de fundo no próprio aparelho"
      ]
    },
    "eyebrow": "PWA FULL STACK",
    "title": "Vestiarium",
    "description": "Guarda-roupa digital em PWA, full stack, que ajuda a decidir o que vestir. Nasceu de um problema real e está aberto para qualquer pessoa usar.",
    "stack": [
      "Next.js",
      "TypeScript",
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Gemini"
    ],
    "stats": [
      {
        "value": "128",
        "label": "testes no back-end"
      },
      {
        "value": "58",
        "label": "rotas na API"
      }
    ],
    "highlights": [
      "Sugestão de looks por regras de dress code, faixa térmica, terceira peça, combinação de cores e peças paradas há mais tempo, sempre com o motivo",
      "Recorte do fundo no próprio aparelho com o modelo U²-Netp (ONNX Runtime Web), sem enviar a foto a terceiros para isso",
      "Camadas: a base aguenta o lugar quente e a terceira peça resolve o lugar frio",
      "Agenda de 30 dias, um look por dia, com aviso de peças indisponíveis",
      "IA opcional: preenche a peça pela foto, sugere nomes e dicas, escolhe o look de um dia e refaz a foto como de catálogo",
      "PWA instalável, em português e inglês, com tema claro e escuro"
    ],
    "sections": [
      {
        "title": "Para quem e por quê",
        "paragraphs": [
          "Minha namorada, a Fernanda, precisava escolher uma roupa que funcionasse no mesmo dia para o escritório, frio e formal, e para a faculdade, quente e informal. Criei o Vestiarium para isso: ele conhece as peças dela, sabe o que está disponível, entende o dress code e o clima de cada lugar e respeita o gosto de cores. Começou para uma pessoa e hoje está aberto para qualquer um."
        ],
        "table": {
          "head": [
            "",
            "Escritório",
            "Faculdade"
          ],
          "rows": [
            [
              "Clima",
              "frio",
              "quente"
            ],
            [
              "Formalidade",
              "dress code (sem camiseta)",
              "informal"
            ]
          ]
        }
      },
      {
        "title": "Como o app resolve",
        "items": [
          "Só considera peças disponíveis",
          "Cada ocasião tem dress code e ambiente térmico, e um look pode atender mais de uma ocasião ao mesmo tempo",
          "Trabalha com camadas, para o mesmo look servir no calor e no frio",
          "Respeita o gosto de cores e aprende com o que é aceito ou recusado",
          "Permite planejar os dias na agenda"
        ]
      },
      {
        "title": "Peças e looks",
        "items": [
          "Cadastro pela câmera ou galeria, com modo sequência",
          "Foto padronizada: endireitada, moldura 4:5, sombra e até 300 KB",
          "Cor sugerida a partir da foto",
          "Busca, filtros combináveis, etiquetas e controle de disponibilidade",
          "Catálogos editáveis: categorias, cores, estampas, tecidos, mangas e ocasiões",
          "Montagem manual com validação: peça única, uma bolsa, até três acessórios",
          "Opção de considerar a previsão do tempo (Open-Meteo)",
          "Favoritos, registro de uso e estatísticas",
          "Aprendizado por contagem de preferências e vereditos entre pares de peças"
        ]
      },
      {
        "title": "Inteligência artificial (opcional)",
        "items": [
          "Preenche os detalhes da peça a partir da foto",
          "Sugere nomes e uma dica para o look",
          "Escolhe o look de um dia e explica o motivo",
          "Gera os lembretes da semana",
          "Refaz a foto da peça como foto de catálogo, com instruções diferentes para cada tipo de peça"
        ]
      },
      {
        "title": "Conta e experiência",
        "items": [
          "E-mail e senha (o login com Google está no código, mas não ativado no app publicado), foto de perfil, troca entre contas e exclusão da conta",
          "Instalável no celular (PWA), mobile-first, com barra de navegação flutuante",
          "Português e inglês, tema claro e escuro, identidade visual própria",
          "Animações de transição e carregamento em esqueleto"
        ]
      },
      {
        "title": "Tecnologias por camada",
        "table": {
          "head": [
            "Camada",
            "Tecnologias"
          ],
          "rows": [
            [
              "Front-end",
              "TypeScript, Next.js 16 (App Router), React 19 (React Compiler), Tailwind CSS 4, TanStack Query, React Hook Form, Zod, Service Worker"
            ],
            [
              "Back-end",
              "Java 21, Spring Boot 4, Spring Security, JWT, Spring Data JPA, JDBC, Bean Validation, API REST"
            ],
            [
              "Banco",
              "PostgreSQL 16, migrações com Flyway"
            ],
            [
              "IA",
              "ONNX Runtime Web (U²-Netp), Google Gemini, FLUX.2 klein no Cloudflare Workers AI"
            ],
            [
              "Testes",
              "JUnit, Testcontainers"
            ],
            [
              "Infra",
              "Docker, Vercel (front), Render (API), Neon (banco), GitHub, GitHub Actions"
            ],
            [
              "Ferramentas",
              "Claude Code como assistente de desenvolvimento"
            ]
          ]
        }
      },
      {
        "title": "Decisões e desafios técnicos",
        "items": [
          "Regras no servidor: o motor de sugestão é código puro, separado do banco, e testado regra a regra",
          "Explicável antes de “inteligente”: as sugestões principais são por regras e mostram o motivo; a IA é um complemento que pode ser desligado, e o usuário confirma o que ela propõe",
          "IA sem custo: modelos gratuitos, limite de pedidos por usuário e modelo reserva quando o principal falha",
          "Privacidade no recorte: o fundo é removido no próprio celular",
          "Fotos no Postgres: comprimidas no aparelho, dispensam um serviço de armazenamento separado",
          "Servidor gratuito e fraco: a partida caiu de 135 s para cerca de 38 s, em um teste com CPU limitada, com class data sharing e ajustes na JVM; depois da limpeza, cerca de 35 s",
          "Enxugamento: retirada de dependências e código sem uso, com o pacote do servidor de 64,6 MB para 56,7 MB",
          "Refatoração: o código passou para inglês, mantendo o banco em português e redirecionando os endereços antigos"
        ]
      },
      {
        "title": "Números",
        "note": "Conferidos em 16/12/2026",
        "items": [
          "128 testes automatizados no back-end, sem falhas",
          "58 rotas na API",
          "20 tabelas e 17 migrações",
          "Cerca de 5,6 mil linhas de Java, 3 mil linhas de testes e 7,9 mil linhas no front",
          "Levantamento de requisitos com 34 requisitos funcionais e 26 regras de negócio"
        ]
      },
      {
        "title": "Linha do tempo",
        "ordered": true,
        "items": [
          "Requisitos levantados com a Fernanda (documento de 24/09/2026)",
          "Base: autenticação e peças",
          "Catálogo, looks, agenda e publicação",
          "Sugestão por regras, aprendizado e clima",
          "Identidade visual, contas, foto padronizada e animações",
          "Inglês, recorte com modelo próprio no aparelho e IA",
          "Limpeza, documentação e README"
        ]
      }
    ],
    "image": "/prints/vestiarium.webp",
    "imageAlt": "Grade de peças do guarda-roupa no app Vestiarium",
    "gallery": [
      {
        "src": "/prints/vestiarium/01.webp",
        "alt": "Vestiarium: Peças do guarda-roupa"
      },
      {
        "src": "/prints/vestiarium/02.webp",
        "alt": "Vestiarium: Peça nova já recortada do fundo"
      },
      {
        "src": "/prints/vestiarium/03.webp",
        "alt": "Vestiarium: Montagem de um look com prévia"
      },
      {
        "src": "/prints/vestiarium/04.webp",
        "alt": "Vestiarium: Sugestão de look com o motivo"
      },
      {
        "src": "/prints/vestiarium/05.webp",
        "alt": "Vestiarium: Agenda com os looks da semana"
      },
      {
        "src": "/prints/vestiarium/06.webp",
        "alt": "Vestiarium: IA escolhendo um look e explicando o motivo"
      },
      {
        "src": "/prints/vestiarium/07.webp",
        "alt": "Vestiarium: Dica de uso de um look"
      },
      {
        "src": "/prints/vestiarium/08.webp",
        "alt": "Vestiarium: Peças no tema escuro"
      }
    ],
    "galleryLayout": "phone",
    "liveUrl": "https://vestiarium.vercel.app",
    "repoUrl": "https://github.com/GustavoThemyus/vestiarium"
  },
  {
    slug: "garage64",
    banner: {
      src: "/prints/banners/garage64.webp",
      alt: "Cartões de desempenho do configurador do Garage64: 276 HP, 392 Nm, 250 km/h e 0 a 100 em 4,9 s",
      caption: "Resultado do configurador, com o desempenho recalculado em tempo real",
      chips: ["482 verificações automatizadas", "109 commits", "Assistente com Gemini"],
      ascii: true,
    },
    eyebrow: "APP MOBILE E WEB",
    title: "Garage64",
    description:
      "Catálogo e configurador de carros para entusiastas, com contas e assistente de IA. Em React Native e Expo, com versão web.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "Gemini API", "Vercel"],
    stats: [
      { value: "109", label: "commits" },
      { value: "~9 mil", label: "linhas de TypeScript" },
    ],
    highlights: [
      "14 carros com filtros por marca, país e tipo, com detalhes e comparação",
      "Configurador com recálculo em tempo real e avisos de compatibilidade",
      "Builds salvas e contas opcionais (cadastro, login, foto, troca de e-mail e senha com exigência da senha atual)",
      "Assistente de IA com Gemini numa função serverless na Vercel: chave só no servidor, sessão obrigatória, limite de 30 perguntas por usuário e 500 por dia, só o primeiro nome chega ao modelo",
      "482 verificações automatizadas no GitHub Actions a cada push, incluindo contas testadas no banco real",
      "Tema claro e escuro",
    ],
    image: "/prints/garage64.webp",
    imageAlt: "Tela de catálogo de carros do aplicativo Garage64, com cards de carros e filtros",
    gallery: [
      { src: "/prints/garage64/01_dark.webp", alt: "Garage64: Catálogo de carros, tema escuro" },
      { src: "/prints/garage64/02_dark.webp", alt: "Garage64: Menu de filtros por marca, país e tipo" },
      { src: "/prints/garage64/03_dark.webp", alt: "Garage64: Lista de builds salvas com avisos de compatibilidade" },
      { src: "/prints/garage64/04_dark.webp", alt: "Garage64: Tela inicial do assistente de IA" },
      { src: "/prints/garage64/05_dark.webp", alt: "Garage64: Detalhes do Skyline GT-R R34" },
      { src: "/prints/garage64/06_dark.webp", alt: "Garage64: Configurador de build, motor e transmissão" },
      { src: "/prints/garage64/07_dark.webp", alt: "Garage64: Configurador de build, freios, direção e tração" },
      { src: "/prints/garage64/08_dark.webp", alt: "Garage64: Resultado da build com desempenho recalculado" },
      { src: "/prints/garage64/09_light.webp", alt: "Garage64: Catálogo de carros, tema claro" },
      { src: "/prints/garage64/10_light.webp", alt: "Garage64: Lista de builds salvas, tema claro" },
      { src: "/prints/garage64/11_light.webp", alt: "Garage64: Assistente de IA, tema claro" },
      { src: "/prints/garage64/12_light.webp", alt: "Garage64: Detalhes do Mustang Shelby, tema claro" },
      { src: "/prints/garage64/13_light.webp", alt: "Garage64: Desempenho e especificações do Mustang Shelby" },
      { src: "/prints/garage64/14_light.webp", alt: "Garage64: Configurador de build, tema claro" },
      { src: "/prints/garage64/15_light.webp", alt: "Garage64: Resultado da build comparado com o original" },
    ],
    galleryLayout: "phone",
    liveUrl: "https://garage64-mobile.vercel.app/",
    repoUrl: "https://github.com/GustavoThemyus/garage64-mobile",
  },
  {
    slug: "e-commerce",
    banner: {
      src: "/prints/banners/e-commerce.webp",
      alt: "Fileira de produtos recomendados da loja, com preço e botão de adicionar ao carrinho",
      caption: "Recomendação por filtragem colaborativa item-item (cosseno)",
      chips: ["136 testes no back-end", "100% de cobertura", "JWT + RBAC por permissões"],
    },
    eyebrow: "LOJA ONLINE",
    title: "E-Commerce Full Stack",
    description:
      "Loja online com carrinho e checkout em PostgreSQL, em produção. Back-end em camadas de domínio, aplicação e infraestrutura, com autenticação JWT e RBAC por permissões.",
    stack: ["Next.js", "Express", "Node.js", "PostgreSQL", "Supabase", "Tailwind CSS", "Vercel"],
    stats: [
      { value: "136", label: "testes no back-end" },
      { value: "100%", label: "cobertura de linhas, ramos e funções" },
    ],
    highlights: [
      "Back-end em módulos por contexto, em camadas de domínio, aplicação e infraestrutura, com API REST",
      "Autenticação com JWT e bcrypt, RBAC por permissões: as rotas checam a permissão, nunca o papel",
      "Recomendação por filtragem colaborativa item-item (cosseno), com os mais bem avaliados quando falta histórico",
      "Preparado para produção: preço recalculado no servidor, CORS restrito, limite de requisições, helmet e RLS",
      "136 testes no back-end (100% de linhas, ramos e funções) e 5 no front-end, validados com defeitos de propósito",
    ],
    image: "/prints/ecommerce.webp",
    imageAlt: "Página de loja do E-Commerce Full Stack, com grade de produtos e botões de adicionar ao carrinho",
    gallery: [
      { src: "/prints/e-commerce/01.webp", alt: "E-Commerce: loja com produtos recomendados" },
      { src: "/prints/e-commerce/02.webp", alt: "E-Commerce: carrinho com resumo do pedido" },
      { src: "/prints/e-commerce/03.webp", alt: "E-Commerce: página de produto com produtos relacionados" },
      { src: "/prints/e-commerce/04.webp", alt: "E-Commerce: página sobre o projeto, com comentários" },
      { src: "/prints/e-commerce/05.webp", alt: "E-Commerce: compra concluída, com confirmação por e-mail" },
    ],
    galleryLayout: "wide",
    liveUrl: "https://e-commerce-self-eight-74.vercel.app/",
    repoUrl: "https://github.com/GustavoThemyus/e-commerce",
  },
  {
    slug: "apostolado-nsn",
    banner: {
      src: "/prints/banners/apostolado-nsn.webp",
      alt: "Cartão do dia no calendário litúrgico: Féria menor, Tempo depois de Pentecostes, cor verde, rito simples",
      caption: "Dia litúrgico calculado em código, pelo calendário de 1962",
      chips: ["7 suítes de teste", "14 anos de calendário verificados", "Sem banco de dados"],
      ascii: true,
    },
    eyebrow: "SITE EM PRODUÇÃO",
    title: "Apostolado NSN",
    description:
      "Guia litúrgico mantido em produção, em domínio próprio, com calendário litúrgico calculado em código e painel administrativo que versiona cada edição como commit.",
    stack: ["React", "Vite", "TypeScript", "Cloudflare Workers", "Cloudflare Access", "API do GitHub"],
    stats: [
      { value: "7", label: "suítes de teste" },
      { value: "14", label: "anos de calendário verificados" },
    ],
    highlights: [
      "Calendário litúrgico de 1962 calculado em código, não tabelado: cômputo da data da Páscoa, precedência e transferência de festas",
      "Sete suítes de teste que verificam catorze anos de calendário",
      "Painel administrativo protegido por Cloudflare Access: cada texto salvo vira um commit no próprio repositório pela API do GitHub",
      "Sem banco de dados: o histórico do Git é o histórico de edições",
      "Deploy automático a cada push na main",
    ],
    image: "/prints/apostolado.webp",
    imageAlt: "Página inicial do Apostolado Nossa Senhora das Neves, com o calendário litúrgico do dia",
    gallery: [
      { src: "/prints/apostolado-nsn/01.webp", alt: "Apostolado NSN: página inicial com o calendário litúrgico do dia" },
      { src: "/prints/apostolado-nsn/02.webp", alt: "Apostolado NSN: guia da Missa do dia" },
      { src: "/prints/apostolado-nsn/03.webp", alt: "Apostolado NSN: calendário de indulgências" },
      { src: "/prints/apostolado-nsn/04.webp", alt: "Apostolado NSN: últimas postagens e seções do site" },
    ],
    galleryLayout: "wide",
    liveUrl: "https://ansn.com.br/",
    repoUrl: "https://github.com/GustavoThemyus/apostolado-nsn",
  },
  {
    slug: "fisioterapia",
    banner: {
      src: "/prints/banners/fisioterapia.webp",
      alt: "Seção “Onde dói?”: mapa do corpo com pontos e lista de tratamentos por região",
      caption: "Seletor de tratamentos por região do corpo",
      chips: ["Agendamento por WhatsApp", "Domínio próprio", "Trabalho para cliente"],
    },
    eyebrow: "SITE INSTITUCIONAL",
    title: "Site de fisioterapeuta",
    description:
      "Site institucional para uma clínica de fisioterapia, com agendamento por WhatsApp, seletor de tratamentos por região do corpo e página sobre a profissional.",
    stack: ["HTML", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare"],
    stats: [
      { value: "7", label: "opções no seletor de tratamentos" },
      { value: "6", label: "seções no site" },
    ],
    highlights: [
      "Agendamento que abre o WhatsApp já com os dados preenchidos",
      "Seletor de tratamentos por região do corpo",
      "Página sobre a profissional, com formação e áreas de atuação",
    ],
    image: "/prints/fisioterapia.webp",
    imageAlt: "Página inicial do site da fisioterapeuta Taisa Tamara, com formulário de agendamento",
    gallery: [
      { src: "/prints/fisioterapia/01.webp", alt: "Site de fisioterapeuta: página inicial com agendamento" },
      { src: "/prints/fisioterapia/02.webp", alt: "Site de fisioterapeuta: seletor de tratamentos por região do corpo" },
      { src: "/prints/fisioterapia/03.webp", alt: "Site de fisioterapeuta: página sobre a profissional" },
      { src: "/prints/fisioterapia/04.webp", alt: "Site de fisioterapeuta: tratamento em 3 passos" },
    ],
    galleryLayout: "wide",
    liveUrl: "https://espacotaisatamara.com.br/",
    note: "Trabalho para cliente, no ar em domínio próprio.",
  },
]
