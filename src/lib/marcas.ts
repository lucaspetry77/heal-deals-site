import type { CollectionEntry } from 'astro:content';
import { slugificar } from './slug';

// As marcas do site não são cadastradas em lugar nenhum: elas são derivadas do campo
// `marca` das peças da collection. Adicionar uma peça de marca nova já cria a entrada
// em /marcas e a rota /marcas/[marca] — sem tocar em código.
export interface Marca {
  nome: string;
  slug: string;
  /** Total de peças da marca no site (inclui vendidas — elas ficam como arquivo). */
  total: number;
  disponiveis: number;
}

export function listarMarcas(pecas: CollectionEntry<'relogios'>[]): Marca[] {
  const porMarca = new Map<string, Marca>();

  for (const peca of pecas) {
    const nome = peca.data.marca;
    const slug = slugificar(nome);
    const marca = porMarca.get(slug) ?? { nome, slug, total: 0, disponiveis: 0 };
    marca.total += 1;
    if (peca.data.status === 'disponivel') marca.disponiveis += 1;
    porMarca.set(slug, marca);
  }

  return [...porMarca.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}

/** "3 peças" · "1 peça" — usado nas listagens de marca. */
export function contagemPecas(total: number): string {
  return `${total} ${total === 1 ? 'peça' : 'peças'}`;
}

/** "2 disponíveis" · "1 disponível" · "todas vendidas". */
export function contagemDisponiveis(disponiveis: number): string {
  if (disponiveis === 0) return 'todas vendidas';
  return `${disponiveis} ${disponiveis === 1 ? 'disponível' : 'disponíveis'}`;
}
