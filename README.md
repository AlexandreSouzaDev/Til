# Til

Landing page de um aplicativo fictício que legenda ligações e conversas em tempo real.

**Página no ar:** [alexandresouzadev.github.io/Til](https://alexandresouzadev.github.io/Til/)

![React](https://img.shields.io/badge/React-19-1b1512?logo=react&logoColor=ff8c29)
![Vite](https://img.shields.io/badge/Vite-8-1b1512?logo=vite&logoColor=ff8c29)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-1b1512?logo=bootstrap&logoColor=ff8c29)
![Sass](https://img.shields.io/badge/Sass-1.x-1b1512?logo=sass&logoColor=ff8c29)
![GSAP](https://img.shields.io/badge/GSAP-3-1b1512?logo=greensock&logoColor=ff8c29)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-1b1512)

![Tela inicial do Til no computador](docs/capa.jpg)

## Sumário

1. [Sobre o projeto](#sobre-o-projeto)
2. [O que a página faz](#o-que-a-página-faz)
3. [Tecnologias](#tecnologias)
4. [Como rodar](#como-rodar)
5. [Estrutura de pastas](#estrutura-de-pastas)
6. [Como o código se organiza](#como-o-código-se-organiza)
7. [Sistema visual](#sistema-visual)
8. [Animações](#animações)
9. [Responsividade](#responsividade)
10. [Acessibilidade](#acessibilidade)
11. [Reconhecimento de voz](#reconhecimento-de-voz)
12. [Publicação](#publicação)
13. [Personalização](#personalização)
14. [Créditos e licenças](#créditos-e-licenças)
15. [Próximos passos](#próximos-passos)
16. [Autor](#autor)

## Sobre o projeto

O til (~) é um sinal escrito com formato de onda sonora. A marca parte daí: do lado esquerdo do símbolo a onda está fatiada em barras, como som, e do lado direito ela vira um traço contínuo, como escrita.

A mesma ideia aparece na página. Na seção "Eles falam / Você lê", as frases atravessam o painel: de um lado são barras de áudio, do outro já são texto.

É um projeto conceitual de front-end. O aplicativo, a marca e as conversas exibidas são fictícios, e não há depoimentos, números de usuários nem selos inventados.

## O que a página faz

| Seção | Conteúdo | Interação |
| --- | --- | --- |
| Início | Título, resumo e retrato sobre o céu | Legenda digitada palavra por palavra, paralaxe |
| Eles falam / Você lê | Comparação entre som e texto | Frases mudam de forma ao cruzar o centro |
| Chamadas | Cinco recursos e um celular | Abas com teclado, troca automática, controles que funcionam na tela do aparelho |
| Motivo | Texto de posicionamento | Retrato se abre na rolagem, duas faixas de frases |
| Transcrição ao vivo | Cena em grupo | Transcreve a voz de quem visita, usando o microfone |
| Conversas | Três artigos curtos | Leitura completa em modal |
| Lista | Cadastro de e-mail | Validação com mensagens de erro e de sucesso |
| Dúvidas | Sete perguntas | Acordeão |

<img src="docs/celular.jpg" alt="Três telas do Til no celular" width="820">

## Tecnologias

| Ferramenta | Uso no projeto | Motivo |
| --- | --- | --- |
| HTML5 e CSS3 | Estrutura semântica, grid, máscaras, `clamp()`, `:has()` | Base de tudo |
| JavaScript (ES2023) | Lógica dos hooks e componentes | Sem TypeScript para manter a entrada simples |
| React 19 | Componentes e estado | Seções independentes e dados separados da marcação |
| Bootstrap 5.3 | Grid, acordeão, modal, offcanvas, dropdown e formulário | Importado por partes via Sass, com variáveis próprias |
| Sass | Tokens e arquivos por seção | Permite sobrescrever o Bootstrap na origem |
| GSAP | ScrollTrigger e SplitText | Animações ligadas à rolagem |
| Lenis | Rolagem suave | Sincronizada com o relógio do GSAP |
| Web Speech API | Transcrição no navegador | Demonstração real, sem servidor |
| Vite 8 | Desenvolvimento e build | Início rápido e saída estática |

## Como rodar

Requisitos: Node.js 22 ou superior e npm.

```bash
git clone https://github.com/AlexandreSouzaDev/Til.git
cd Til
npm install
npm run dev
```

A página abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Gera a versão final em `dist/` |
| `npm run preview` | Serve a pasta `dist/` localmente |

## Estrutura de pastas

```text
Til/
├── .github/workflows/
│   └── deploy.yml            publicação no GitHub Pages
├── docs/                     imagens deste README
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/img/           fotos recortadas, céu e nuvens em WebP
│   ├── components/
│   │   ├── Button.jsx        botão com letras que giram no hover
│   │   ├── Logo.jsx          símbolo e marca
│   │   ├── Marquee.jsx       faixa contínua
│   │   ├── Navbar.jsx        menu, dropdown e offcanvas
│   │   ├── Photo.jsx         imagem com versão para celular e nova tentativa
│   │   ├── Phone.jsx         celular e suas cinco telas
│   │   └── Waveform.jsx      ondas em canvas
│   ├── data/
│   │   └── content.js        todos os textos da página
│   ├── hooks/
│   │   ├── useCaptions.js    revela frases palavra por palavra
│   │   ├── useInView.js      observa se o elemento está na tela
│   │   ├── useSmoothScroll.js
│   │   └── useSpeech.js      reconhecimento de voz
│   ├── lib/
│   │   ├── gsap.js           registro dos plugins
│   │   └── motion.js         preferência de movimento
│   ├── sections/             uma seção da página por arquivo
│   ├── styles/
│   │   ├── _variables.scss   tokens e variáveis do Bootstrap
│   │   ├── _base.scss        títulos, botões e utilitários
│   │   ├── _*.scss           um arquivo por seção
│   │   └── main.scss
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Como o código se organiza

- **Seções** montam a página e cuidam das próprias animações.
- **Componentes** são reaproveitados por mais de uma seção ou isolam algo complexo, como o celular.
- **Hooks** guardam comportamento sem marcação.
- **Dados** ficam em `content.js`. Trocar um texto não exige abrir componente.

```mermaid
flowchart LR
  content[data/content.js] --> sections
  hooks --> sections
  hooks --> components
  components --> sections
  motion[lib/motion.js] --> hooks
  motion --> components
  sections --> App
```

## Sistema visual

### Cores

| Nome | Valor | Onde aparece |
| --- | --- | --- |
| `$ink` | `#1b1512` | Texto, seções escuras e rodapé |
| `$bark` | `#2c211d` | Cartões sobre fundo escuro |
| `$sheet` | `#fdf5f1` | Fundo claro principal |
| `$sand` | `#e7ddd5` | Fundo da seção de chamadas |
| `$blush` | `#f3e7e1` | Cartões sobre fundo claro |
| `$sky` | `#4f7596` | Céu, base das áreas com retrato |
| `$orange` | `#ff8c29` | Ações, ícones e símbolo |

### Tipografia

Uma família só, a [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk), em versão variável e servida pelo próprio projeto. Títulos usam peso 500, entreletra de `-0.045em` e tamanho fluido com `clamp()`.

### Formas

Cada seção é uma folha que sobe sobre a anterior, com cantos superiores de 28 a 56 px conforme a largura da tela (`--round`).

## Animações

| Onde | O que acontece | Técnica |
| --- | --- | --- |
| Abertura | Título sobe por linhas, retrato entra, rastro no céu é desenhado | Timeline do GSAP e SplitText |
| Início, na rolagem | Retrato, texto e nuvens se movem em velocidades diferentes | ScrollTrigger com `scrub` |
| Eles falam / Você lê | Frases cruzam os painéis e mudam de barras para texto | Duas trilhas CSS sincronizadas |
| Ondas | Barras e curva respondem ao tempo | Canvas, só enquanto visível |
| Celular | Entra inclinado e endireita | ScrollTrigger |
| Retrato do motivo | Moldura abre até a largura total | `clip-path` com `scrub` |
| Botões | Letras giram em sequência | CSS, com atraso por índice |
| Rodapé | Símbolo e letras sobem um a um | ScrollTrigger |

Quem usa a preferência de movimento reduzido do sistema recebe a página sem animações de entrada, rolagem suave ou trocas automáticas. O botão **Pausar animações**, no rodapé, interrompe os movimentos contínuos e guarda a escolha no navegador.

## Responsividade

Os pontos de quebra são os do Bootstrap. Títulos, espaços e raios são fluidos entre eles.

| Largura | Comportamento |
| --- | --- |
| Até 575 px | Uma coluna, retrato abaixo do texto, formulário empilhado |
| 576 a 991 px | Artigos e atalhos em duas colunas, menu em offcanvas |
| 992 px ou mais | Menu completo, abas ao lado do celular, artigos em três colunas |

Conferido em 320, 390, 768, 1024, 1440 e 1920 px, sem rolagem horizontal.

## Acessibilidade

- Sem violações WCAG 2 A e AA na verificação automática do axe-core.
- Link para pular direto ao conteúdo e foco visível em todos os controles.
- Abas navegáveis pelas setas do teclado, com `role="tablist"`.
- Textos animados têm versão completa para leitores de tela.
- Faixas contínuas pausam no hover e as repetições ficam ocultas para leitores de tela.
- Erros do formulário e do microfone explicam o que fazer.

A verificação automática não substitui teste com pessoas. Esse é o primeiro item dos [próximos passos](#próximos-passos).

## Reconhecimento de voz

O botão **Testar com a minha voz** usa a [Web Speech API](https://developer.mozilla.org/docs/Web/API/Web_Speech_API) com `pt-BR`.

| Navegador | Situação |
| --- | --- |
| Chrome e Edge | Funciona, com permissão de microfone |
| Safari | Funciona de forma parcial |
| Firefox | Sem suporte. A página mostra um aviso |

O microfone só liga depois do clique e exige `https` ou `localhost`. O projeto não grava nem envia áudio, mas alguns navegadores processam a fala nos servidores do fabricante.

## Publicação

O fluxo em `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`.

1. Crie o repositório e envie o código.
2. Em **Settings > Pages**, escolha **GitHub Actions** como origem.
3. Faça um push na `main` ou rode o fluxo manualmente em **Actions**.

O `base: './'` do Vite deixa os caminhos relativos, então o build também funciona em Netlify, Vercel ou qualquer hospedagem estática.

## Personalização

| Quero mudar | Arquivo |
| --- | --- |
| Textos, artigos e perguntas | `src/data/content.js` |
| Cores, fonte e variáveis do Bootstrap | `src/styles/_variables.scss` |
| Símbolo | `src/components/Logo.jsx` e `public/favicon.svg` |
| Fotos | `src/assets/img/`, mantendo os nomes |
| Tempo de troca das abas | `DELAY` em `src/sections/Calls.jsx` |
| Destino do formulário | função `submit` em `src/sections/Waitlist.jsx` |

## Créditos e licenças

### Referência de design

Estudo visual inspirado na landing page da [Rylo](https://rylo.com). O layout, o código, os textos, a marca e as imagens foram refeitos. Nenhum material da empresa foi usado e não há vínculo com ela.

### Fotografias

| Arquivo | Origem | Licença |
| --- | --- | --- |
| `pessoa-hero.webp` | [Brooke Cagle, StockSnap](https://stocksnap.io/photo/people-woman-MU7G67710S) | CC0 |
| `pessoa-ceu.webp` | [StockSnap](https://stocksnap.io/photo/male-fitness-KERPZTONGA) | CC0 |
| `leitura.webp` e `leitura-celular.webp` | [LinkedIn Sales Navigator, StockSnap](https://stocksnap.io/photo/woman-working-KFOCL5M9AN) | CC0 |
| `amigos.webp` e `amigos-celular.webp` | [Helena Lopes, StockSnap](https://stocksnap.io/photo/friends-hugging-6ZYX4YY4IR) | CC0 |
| `artigo-ligacao.webp` | [LinkedIn Sales Navigator, StockSnap](https://stocksnap.io/photo/handsfree-man-HGLRYTKVWL) | CC0 |
| `artigo-libras.webp` | [PxHere](https://pxhere.com/en/photo/676098) | CC0 |
| `artigo-reuniao.webp` | [WordPress Photos](https://wordpress.org/photos/photo/39364651ac/) | CC0 |

`pessoa-hero.webp` e `pessoa-ceu.webp` tiveram o fundo removido, e a segunda recebeu ajuste de cor. `amigos.webp` recebeu ajuste de cor. Nela e nas duas versões de `leitura`, só o cenário em volta foi ampliado. `ceu.webp` e `nuvens.webp` foram gerados por código.

### Software

Código sob licença [MIT](LICENSE). Host Grotesk sob SIL Open Font License. Bootstrap e Bootstrap Icons sob MIT. GSAP sob a licença padrão gratuita da GreenSock.

## Próximos passos

- [ ] Testar a página com pessoas surdas e com perda auditiva
- [ ] Versão em Libras dos textos principais
- [ ] Ligar o formulário a um serviço de e-mail
- [ ] Testes de componentes com Vitest
- [ ] Tradução para inglês

## Autor

**Alexandre de Souza Moreira**, Vitória, ES

[Portfólio](https://alexandresouzadev.github.io/portfolio/) | [GitHub](https://github.com/AlexandreSouzaDev) | [LinkedIn](https://www.linkedin.com/in/alexandresouzadev07)
