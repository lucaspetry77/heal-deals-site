# Modelo de peça — `src/content/relogios/<slug>.md`

Copie o bloco abaixo para criar uma peça nova. O nome do arquivo é o slug da rota
(`rolex-oyster-perpetual-date-1976.md` → `/relogios/rolex-oyster-perpetual-date-1976/`).

Regra que vale pra tudo: **nunca inventar dado de peça.** Enquanto a informação não
existe, o valor fica como `[PENDENTE — ...]` e aparece assim no site, marcado.

```md
---
nome: Rolex Oyster Perpetual Date        # título grande da página
marca: Rolex                             # gera /marcas/<marca>
ano: "1976"                              # "1976" ou "Anos 1970" — sempre entre aspas
preco: 27500                             # em reais, sem centavos. `null` = ainda não definido
status: disponivel                       # disponivel | vendido
destaque: true                           # entra no carrossel da home
ordemDestaque: 1                         # posição no carrossel (menor = primeiro)

# Primeira foto = capa (aparece nos cards e abre a galeria).
# A ordem importa: ver "Como as fotos são distribuídas" abaixo.
fotos:
  - ../../assets/relogios/rolex-oyster-perpetual-date-1976/01.jpg
  - ../../assets/relogios/rolex-oyster-perpetual-date-1976/02.jpg

# Ficha técnica. Chave sem valor: apague a linha (some da tabela).
especificacoes:
  referencia: '[PENDENTE — referência do modelo]'
  calibre: '[PENDENTE — calibre e tipo de movimento]'
  caixa: '[PENDENTE — material e formato da caixa]'
  diametro: '[PENDENTE — diâmetro, em mm]'
  luneta: '[PENDENTE — luneta]'
  mostrador: '[PENDENTE — mostrador]'
  cristal: '[PENDENTE — cristal]'
  pulseira: '[PENDENTE — pulseira e fecho]'
  reservaDeMarcha: '[PENDENTE — reserva de marcha]'
  procedencia: '[PENDENTE — de onde veio a peça]'

# Relatório de condição, parte a parte — descrever o desgaste real, sem maquiar.
condicao:
  caixa: '[PENDENTE — condição da caixa]'
  mostrador: '[PENDENTE — condição do mostrador]'
  movimento: '[PENDENTE — condição do movimento e última revisão]'
  pulseira: '[PENDENTE — condição da pulseira]'

# O que vai junto com a peça.
acompanha:
  - '[PENDENTE — o que acompanha esta peça]'

# Frase de destaque da história (pull quote). Opcional: apague a linha se não houver.
citacao: '[PENDENTE — frase de destaque da história]'
---

Primeiro bloco da história: por que este modelo importa, o que ele era na época.

---

Segundo bloco: o caminho deste exemplar específico até a HEAL.
```

## Onde cada campo aparece na página da peça

| Campo | Onde aparece |
|---|---|
| `nome` + `ano` | título da abertura, barra fixa, cards, aba do navegador |
| `marca` | trilha de navegação e `/marcas/<marca>` |
| `preco` | abertura e barra fixa (`R$ 00.000`; `null` vira placeholder) |
| `status` | selo "Vendido" e troca o CTA por "Quero algo parecido" |
| `fotos` | galeria, "Detalhes", história, condição, foto que expande, lightbox |
| `especificacoes` | resumo ao lado da foto (calibre, diâmetro, caixa, referência) e **Ficha técnica** (tudo) |
| `condicao` | **Relatório de condição** |
| `acompanha` | "O que acompanha", na ficha técnica |
| `citacao` | pull quote dentro da história |
| corpo do arquivo | **A história desta peça** |

## A história e o divisor

O corpo do arquivo é a história. O `---` no meio (linha sozinha, com linha em branco
antes e depois) marca **onde a história se parte em dois blocos**: com dois blocos e
pelo menos duas fotos sobrando, a seção monta o zigue-zague texto → foto → foto → texto.
Sem o divisor, o texto sai inteiro numa coluna só.

## Como as fotos são distribuídas

A ordem da lista define o uso. Contando a partir da segunda foto (a primeira é sempre a capa):

| Posição na lista | Uso |
|---|---|
| 1ª | capa: cards, primeira do palco |
| 2ª a 5ª | seção "Detalhes do seu próximo (ou primeiro) vintage" |
| 6ª e 7ª | fotos da história |
| 8ª | foto do relatório de condição |
| 9ª | foto que expande no scroll (vale escolher a mais bonita em close) |

Todas continuam navegáveis no lightbox, independentemente da posição. Peças com poucas
fotos simplesmente não exibem as seções que ficariam sem imagem — a página não quebra.
