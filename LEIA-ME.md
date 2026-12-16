# Portfólio, Gustavo Themyus

Vite + React + TypeScript + Tailwind CSS v4, sem backend. A página inicial (`/`) reúne todas as seções; cada projeto também tem sua própria rota de detalhe (`/projetos/<slug>`), navegação só no front-end (React Router).

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Como trocar os prints dos projetos

As imagens dos cards ficam em `public/prints/`, todas em `.webp` (redimensionadas e comprimidas: o total caiu de ~1,8MB para ~235KB sem perda visível de qualidade): `garage64.webp`, `ecommerce.webp`, `apostolado.webp` e `fisioterapia.webp`.

Para trocar um print:

1. Salve a imagem em `public/prints/`, de preferência já em `.webp` e redimensionada para no máximo ~1200px de largura (não precisa do tamanho original do print).
2. Abra `src/data/projects.ts`.
3. No projeto correspondente, adicione (ou troque) os campos `image` e `imageAlt`:

```ts
image: "/prints/ecommerce.webp",
imageAlt: "Descrição curta da tela mostrada",
```

4. Salve e recarregue a página (`npm run dev` já atualiza sozinho).

## Foto

A seção Sobre usa `public/photos/gustavo-recorte.jpg`, um recorte de `gustavo.jpg` com cabeça e torso sobre fundo preto, desenhado em caracteres pelo componente `AsciiArt` em `src/components/About.tsx`. Para trocar, substitua o recorte (mesmo nome) por uma imagem com fundo preto.

## Arte clássica em caracteres

As figuras são imagens comuns convertidas em caracteres na hora, num `<canvas>`, pelo componente `src/components/AsciiArt.tsx` (brilho de cada célula vira um caractere em tom cobre/dourado, com uma leve cintilação que desliga sozinha se o sistema pedir menos movimento). Imagens-fonte, todas em domínio público, em `public/images/`:

Abaixo de 1024px as artes viram faixas na largura da tela, com caracteres menores. O afresco e as mãos usam as versões `*-contrast.jpg` (mesma imagem com contraste local reforçado). Se trocar uma imagem, gere de novo a versão de contraste.

- `creation-of-adam.jpg` e `hands.jpg` (recorte das mãos): Michelangelo, A Criação de Adão, Capela Sistina. Usadas no hero e no Contato.
- `bust.jpg`: Busto de Aristófanes, Galeria Uffizi. Usado na seção Stack.
- `atlas.jpg`: Atlas, gravura do livro Star Lore of All Ages (1911). Usado na Trajetória (só em telas grandes).

As colunas jônicas da seção Stack não vêm de imagem: são desenhadas por código em `src/components/ionicColumn.ts`. Os logos de tecnologia vêm do pacote `simple-icons` (licença CC0).

Para ajustar uma arte, mexa nas props do `AsciiArt` onde ele é usado: `cell` (tamanho do caractere), `low`/`high` (quais tons de cinza viram caractere: subir `low` deixa só as partes mais claras e cria mais espaço escuro), `intensity` (brilho geral).

## Páginas de detalhe de cada projeto

Cada projeto em `src/data/projects.ts` tem um `slug` (usado na URL `/projetos/<slug>`), um campo opcional `highlights` (lista de destaques) e um campo opcional `gallery` (galeria de prints, com ampliação ao clicar, setas e Esc). Os 4 projetos têm galeria, com os prints em `public/prints/<slug>/`. Nos prints da fisioterapia o telefone do cabeçalho foi desfocado, e no print do carrinho da loja o e-mail de quem compra também. Para adicionar a galeria de outro projeto, coloque os prints em `public/prints/<slug>/` (de preferência `.webp`, até ~1200px de largura) e liste-os no campo `gallery` do projeto, com `galleryLayout: "wide"` para prints de site (horizontais) ou `"phone"` para prints de celular.

## Pendências de conteúdo

O card "Site de fisioterapeuta" tem a stack tirada do código do site. Falta só `repoUrl`, caso você queira mostrar o repositório. Para completar, edite o objeto do projeto `"Site de fisioterapeuta"` em `src/data/projects.ts`.

## Deploy na Vercel

O projeto já está pronto para a Vercel. Como agora tem mais de uma rota (`/projetos/<slug>`), tem um arquivo `vercel.json` na raiz que redireciona qualquer caminho para `index.html` (senão, abrir uma página de projeto direto pela URL, ou dar F5 nela, dá 404). Duas formas de publicar:

### Opção A: pelo site da Vercel, com GitHub (recomendado)

1. Crie um repositório no GitHub e suba este projeto para lá:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/GustavoThemyus/SEU-REPOSITORIO.git
   git push -u origin main
   ```
2. Acesse https://vercel.com e entre com sua conta (pode ser pela conta do GitHub).
3. Clique em "Add New..." → "Project".
4. Selecione o repositório que você acabou de criar.
5. A Vercel detecta Vite automaticamente (Build Command `npm run build`, Output Directory `dist`). Não precisa mudar nada.
6. Clique em "Deploy" e aguarde terminar.
7. Quando terminar, a Vercel mostra a URL pública (algo como `seu-projeto.vercel.app`).

### Opção B: pela linha de comando, sem GitHub

1. Instale a CLI da Vercel (uma vez só):
   ```bash
   npm install -g vercel
   ```
2. Dentro da pasta do projeto, rode:
   ```bash
   vercel
   ```
3. Siga as perguntas na tela (login, nome do projeto, confirmar configurações padrão).
4. Para publicar a versão final em produção:
   ```bash
   vercel --prod
   ```


## Idiomas

O botão PT/EN no topo troca o idioma na hora e a escolha fica salva no navegador. O texto em português continua escrito nos componentes e em `src/data/`; a tradução de cada frase fica em `src/i18n/en.ts`, com a frase em português como chave. Ao mudar um texto em português, atualize a chave nesse arquivo, senão ele aparece em português também no modo EN. O título do topo fica em `src/components/Hero.tsx`. Os currículos são `public/CV-GustavoThemyus.pdf` (português) e `public/Resume-GustavoThemyus.pdf` (inglês): os botões do topo abrem o do idioma escolhido, e o rodapé oferece os dois.

## Vestiarium

O projeto fica em `src/data/projects.ts`. Além dos campos dos outros, ele usa `sections`, desenhadas por `src/components/ProjectSections.tsx` na página do projeto (história, tabelas e listas). Os prints vêm de `docs/screenshots` do repositório do Vestiarium e usam um guarda-roupa de demonstração.
