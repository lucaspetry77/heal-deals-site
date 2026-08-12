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
preco           number | null (BRL) — PREÇO É VISÍVEL no site (formatar R$ 00.000)
status          "disponivel" | "vendido"
destaque        boolean — entra no carrossel da home
ordemDestaque   number (opcional) — posição no carrossel da home (menor = primeiro)
fotos           array de imagens (primeira = capa; a ordem define o uso na página da peça)
especificacoes  objeto chave-valor = ficha técnica. Chaves típicas: referencia, calibre,
                caixa, diametro, luneta, mostrador, cristal, pulseira, reservaDeMarcha, procedencia
condicao        objeto chave-valor = relatório de condição parte a parte
                (caixa, mostrador, movimento, pulseira)
acompanha       array de strings — o que vai junto com a peça
citacao         string (opcional) — pull quote dentro da história
corpo (md)      "história do relógio". Um `---` no meio parte a história em dois blocos,
                o que monta o zigue-zague texto → foto → foto → texto
```

**`referencia/modelo-peca.md` é a fonte canônica**: bloco pronto pra copiar, o que cada campo alimenta na página e como as fotos são distribuídas pelas seções. Atualizar junto sempre que o schema mudar.

Título padronizado em todo o site: **Nome** grande + **ano** menor em linha própria (uppercase, letterspaced) — como na hero de referência.

## WhatsApp (a conversão)

- Número: **+55 51 99766-2698**
- Link padrão: `https://wa.me/5551997662698?text=<mensagem urlencoded>`
- Mensagem pré-preenchida na página da peça: `Olá! Tenho interesse no [nome da peça]. Pode me ajudar?`
- Mensagem genérica (botão flutuante fora de peça): `Olá! Vim pelo site da HEAL. Pode me ajudar?`
- Mensagem do botão flutuante em página de peça (modular por modelo): `Olá! Vim pelo site da HEAL e estou interessado no modelo [nome da peça]. Pode me ajudar?`
- **Botão flutuante em todas as páginas, EXCETO sobre a hero da home** (aparece após rolar a hero; nas demais páginas, sempre visível). **Podem existir exceções**: onde a página já tiver um CTA de WhatsApp fixo na viewport, o flutuante sai, pra não empilhar dois. É o caso da página de peça, que usa a barra fixa de conversão (`BarraPeca`) e passa `comWhatsAppFloat={false}`. Ao criar uma exceção nova, o critério é esse — nunca deixar a página sem nenhum CTA fixo.
- CTA "Saber mais" da home leva à página da peça; na página da peça o CTA primário é o WhatsApp.
- Tracking de cliques do botão: **pendente proposital** (ver Pendências).

## Design

- **Header único em todo o site (`Header.astro`)** — linha única: lockup (logo + subtítulo 2 linhas) à esquerda, navegação à direita (Marcas dropdown / Sobre nós / Como funciona / lupa com busca expansível). Mesmo desenho em todas as páginas; só o tema muda: `solido` nas páginas claras (com linha de baixo) e `sobreposto` na home, flutuando sobre a hero em cores invertidas. Substitui o masthead centralizado que a hero de referência tinha.
- **Hero da home: implementar 1:1 a partir de `referencia/heal-hero.html`** — carrossel fullscreen, captions com título + ano + botão com fill hover da direita pra esquerda, Ken Burns sutil, barras de progresso. Portar o comportamento e os valores reais (easings, durações, opacidades do scrim), não uma imitação aproximada. Exceção proposital: o masthead da referência foi trocado pelo header padrão acima.
- **Páginas internas: fundo claro, estilo Analog:Shift** — limpo, respiro, fotografia dominando, tipografia disciplinada.
- Tokens de partida (evoluir para um design system próprio em sessão dedicada):
  - `--white: #FAFAF8` · `--ink: #101010` · linhas em rgba com baixa opacidade
  - Display: **Archivo** (variable, usar font-stretch ~105–118% nos títulos/wordmark contexts)
  - Corpo: **Hanken Grotesk** (300/400/500)
  - Botões/labels: uppercase, letterspacing largo (.2em+), font-size pequeno (~.72rem)
- Assets em `referencia/assets/`: fotos das 3 peças atuais + logo branca (gerada com transparência). A logo oficial preta (fundo claro) também está lá — pedir ao dono a versão branca oficial.
- **Marcas: NUNCA usar o logotipo das casas — só citar o nome.** Não temos autorização de uso das marcas de Rolex, Omega, Cartier, Tudor, Patek Philippe, Audemars Piguet, Breitling, Baume & Mercier etc.; a citação nominal é o que podemos fazer. Não subir SVG/PNG de logo de marca pro repositório, não desenhar aproximação da coroa/escudo/cruz, não usar o símbolo como ícone, favicon ou watermark. Onde antes ia logo, vai o wordmark tipográfico nosso: **`NomeMarca.astro`** (Archivo, uppercase, tracking .08em, cor do contexto) — é o único componente que desenha nome de marca em escala, então peso e tracking se ajustam lá, não em cada página. Vale pra grade de marcas da home (`GridMarcas`), `/marcas` e `/marcas/[marca]`. (A regra anterior, de servir as logos oficiais nas cores originais via `LogoMarca`, está revogada — componente e assets removidos.)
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
- Commits pequenos e descritivos. Componentes Astro pequenos e compostos (`Header`, `WhatsAppFloat`, `PecaCard`, `TituloPeca`, `TabelaSpecs`, `CTAWhatsApp`...).
- Nunca inventar dados de peças (preço, condição, procedência) — usar placeholder claramente marcado quando faltar informação.
- Performance importa: site de fotografia. LCP da home é a primeira foto do carrossel — preload dela; lazy no resto.

## Contexto de negócio (pra tomar boas decisões)

- O dono trabalha com branding: vai ter opinião forte sobre visual e voz. O diferencial da loja é curadoria + confiança.
- Público: compradores/colecionadores de relógio vintage no Brasil; ticket alto; a venda real acontece na conversa do WhatsApp — o site existe pra gerar essa conversa qualificada.
- Histórico: o projeto já foi um marketplace com 40-50 peças de terceiros; o pivô foi para ~10 peças próprias. O site substitui essa versão anterior.
