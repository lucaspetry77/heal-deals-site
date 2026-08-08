# CLAUDE.md — HEAL · Loja de Relógios Vintage

## O que é este projeto

Site institucional + vitrine de vendas da **HEAL**, loja de relógios vintage de curadoria própria (~10 peças de marcas top: Rolex, Omega, Cartier, Tudor, Audemars Piguet, Patek Philippe, etc.). O dono é forte em branding e curadoria; o site precisa transmitir confiança e justificar ticket alto.

**Modelo mental: galeria, não e-commerce.** Catálogo pequeno e curado — cada peça é tratada editorialmente (história + especificações + fotos boas), não como card de loja. Não há carrinho nem checkout.

**A conversão primordial é UMA: o usuário chamar no WhatsApp.** Todo o site converge pra isso.

## Stack e decisões de arquitetura

- **Astro** (multipage, output estático). Sem backend neste momento — tudo se resolve via WhatsApp.
- **Deploy: Vercel.**
- **Conteúdo: Astro Content Collections** (uma entry markdown/JSON por relógio).
  - Requisito importante: **o dono precisa cadastrar/editar peças sozinho, sem código.** Recomendação: acoplar **Keystatic** (git-based, admin UI, funciona bem com Astro + Vercel, grátis) por cima das collections. Decisão revisável — se Keystatic criar atrito, avaliar Decap CMS ou TinaCMS. Não usar CMS com banco/servidor próprio.
- **Busca: client-side simples** (sem serviço externo). Escopo: nome, marca, referência. Acionada pela lupa da navbar. Com ~10-50 peças, filtrar um JSON gerado no build resolve.
- Imagens via `astro:assets` (otimização automática, formatos modernos, lazy loading fora da hero).

## Mapa de páginas

| Rota | Conteúdo |
|---|---|
| `/` | Home. Hero = carrossel fullscreen (ver `referencia/heal-hero.html`). Demais seções a definir em sessão de trabalho. |
| `/relogios` | Listagem geral das peças. Disponíveis primeiro; vendidos permanecem no site como arquivo (prova social + SEO), claramente marcados. |
| `/relogios/[slug]` | Página individual da peça (ver estrutura abaixo). |
| `/marcas/[marca]` | Listagem filtrada por marca. Gerar estaticamente a partir das marcas presentes na collection. |
| `/sobre-nos` | História da loja, posicionamento, quem é o curador. |
| `/como-funciona` | Página explicativa do processo de compra (ver → conversar no WhatsApp → garantias → envio). |
| `/como-selecionamos-relogios` | Página explicativa do critério de curadoria. |

As páginas explicativas são um padrão que vai crescer (ex: autenticidade, cuidados com relógio vintage) — estruturar como collection ou pasta própria pra facilitar adicionar novas.

## Schema da peça (Content Collection `relogios`)

```
slug            string (kebab-case, ex: rolex-oyster-perpetual-date-1976)
nome            string (ex: "Rolex Oyster Perpetual Date")
marca           string (ex: "Rolex") — usada pra gerar /marcas/[marca]
ano             string (ex: "1976" ou "Anos 1970") — sempre exibido no formato padronizado
preco           number (BRL) — PREÇO É VISÍVEL no site (formatar R$ 00.000)
status          "disponivel" | "vendido"
destaque        boolean — entra no carrossel da home
fotos           array de imagens (primeira = capa)
especificacoes  objeto chave-valor exibido como tabela. Chaves típicas:
                referencia, calibre, caixa, diametro, pulseira, condicao, procedencia, acompanha
corpo (md)      "história do relógio" — texto editorial da peça
```

Título padronizado em todo o site: **Nome** grande + **ano** menor em linha própria (uppercase, letterspaced) — como na hero de referência.

## WhatsApp (a conversão)

- Número: **+55 51 99766-2698**
- Link padrão: `https://wa.me/5551997662698?text=<mensagem urlencoded>`
- Mensagem pré-preenchida na página da peça: `Olá! Tenho interesse no [nome da peça]. Pode me ajudar?`
- Mensagem genérica (botão flutuante fora de peça): `Olá! Vim pelo site da HEAL. Pode me ajudar?`
- Mensagem do botão flutuante em página de peça (modular por modelo): `Olá! Vim pelo site da HEAL e estou interessado no modelo [nome da peça]. Pode me ajudar?`
- **Botão flutuante em todas as páginas, EXCETO sobre a hero da home** (aparece após rolar a hero; nas demais páginas, sempre visível).
- CTA "Saber mais" da home leva à página da peça; na página da peça o CTA primário é o WhatsApp.
- Tracking de cliques do botão: **pendente proposital** (ver Pendências).

## Design

- **Hero da home: implementar 1:1 a partir de `referencia/heal-hero.html`** — carrossel fullscreen, lockup logo + subtítulo 3 linhas, navbar (Marcas dropdown / Sobre nós / lupa com busca expansível), captions com título + ano + botão com fill hover da direita pra esquerda, Ken Burns sutil, barras de progresso. Portar o comportamento e os valores reais (easings, durações, opacidades do scrim), não uma imitação aproximada.
- **Páginas internas: fundo claro, estilo Analog:Shift** — limpo, respiro, fotografia dominando, tipografia disciplinada.
- Tokens de partida (evoluir para um design system próprio em sessão dedicada):
  - `--white: #FAFAF8` · `--ink: #101010` · linhas em rgba com baixa opacidade
  - Display: **Archivo** (variable, usar font-stretch ~105–118% nos títulos/wordmark contexts)
  - Corpo: **Hanken Grotesk** (300/400/500)
  - Botões/labels: uppercase, letterspacing largo (.2em+), font-size pequeno (~.72rem)
- Assets em `referencia/assets/`: fotos das 3 peças atuais + logo branca (gerada com transparência). A logo oficial preta (fundo claro) também está lá — pedir ao dono a versão branca oficial.
- Acessibilidade e qualidade: `prefers-reduced-motion` respeitado em todo motion, foco visível, navegação por teclado no carrossel e dropdown, `min-h-[100dvh]`/`100dvh` pra hero (nunca `100vh` puro), alt text real nas fotos das peças.

## Peças atuais (dados reais parciais)

1. Rolex Oyster Perpetual Date — 1976
2. Cartier Santos Galbée Automatic Two Tone — Anos 1980
3. Tudor Prince Oysterdate — Anos 1970

(Preços, especificações e histórias: coletar com o dono ao criar as entries.)

## Pendências PROPOSITAIS — não resolver sem alinhamento

Deixadas de fora de propósito nesta fase. Não implementar por conta própria:

- Domínio e configuração de DNS
- SEO além do básico higiênico (title/description/OG por página e sitemap podem; estratégia de keywords e conteúdo SEO, não)
- Analytics (GA4), Meta Pixel e tracking de conversão do botão de WhatsApp

## Convenções

- Idioma do site e do conteúdo: **PT-BR**. Código e nomes de arquivos em inglês são ok; rotas em português conforme o mapa acima.
- Commits pequenos e descritivos. Componentes Astro pequenos e compostos (`Navbar`, `WhatsAppFloat`, `PecaCard`, `TituloPeca`, `TabelaSpecs`, `CTAWhatsApp`...).
- Nunca inventar dados de peças (preço, condição, procedência) — usar placeholder claramente marcado quando faltar informação.
- Performance importa: site de fotografia. LCP da home é a primeira foto do carrossel — preload dela; lazy no resto.

## Contexto de negócio (pra tomar boas decisões)

- O dono trabalha com branding: vai ter opinião forte sobre visual e voz. O diferencial da loja é curadoria + confiança.
- Público: compradores/colecionadores de relógio vintage no Brasil; ticket alto; a venda real acontece na conversa do WhatsApp — o site existe pra gerar essa conversa qualificada.
- Histórico: o projeto já foi um marketplace com 40-50 peças de terceiros; o pivô foi para ~10 peças próprias. O site substitui essa versão anterior.
