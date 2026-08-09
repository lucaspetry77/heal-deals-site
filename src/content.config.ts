import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Schema conforme CLAUDE.md. O slug da peça é o nome do arquivo (kebab-case).
const relogios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/relogios' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      marca: z.string(),
      ano: z.string(),
      // null = preço ainda não coletado com o dono (nunca inventar valor)
      preco: z.number().positive().nullable(),
      status: z.enum(['disponivel', 'vendido']),
      destaque: z.boolean().default(false),
      // posição no carrossel da home (menor = primeiro); sem valor, entra no fim
      ordemDestaque: z.number().optional(),
      fotos: z.array(image()).min(1),
      especificacoes: z.record(z.string()).default({}),
      // Relatório de condição: parte do relógio -> avaliação honesta.
      // Chaves típicas: caixa, mostrador, movimento, pulseira. Vazio = ainda não coletado.
      condicao: z.record(z.string()).default({}),
      // Itens que acompanham a peça (caixa original, manual, nota da revisão...).
      acompanha: z.array(z.string()).default([]),
      // Frase de destaque da história, exibida como pull quote. Opcional.
      citacao: z.string().optional(),
    }),
});

export const collections = { relogios };
