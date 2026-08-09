import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getImage } from 'astro:assets';

// Índice de busca gerado no build (ver CLAUDE.md: busca client-side, sem serviço externo).
// Escopo da busca: nome, marca, referência — mais o ano, que é barato e ajuda.
export const GET: APIRoute = async () => {
  const pecas = await getCollection('relogios');
  // Disponíveis primeiro, mesma ordenação da listagem
  const ordenadas = [...pecas].sort(
    (a, b) => Number(a.data.status === 'vendido') - Number(b.data.status === 'vendido')
  );

  const indice = await Promise.all(
    ordenadas.map(async (peca) => {
      const thumb = await getImage({ src: peca.data.fotos[0], width: 200, format: 'webp' });
      return {
        url: `/relogios/${peca.id}/`,
        nome: peca.data.nome,
        marca: peca.data.marca,
        ano: peca.data.ano,
        referencia: peca.data.especificacoes.referencia ?? '',
        status: peca.data.status,
        thumb: thumb.src,
      };
    })
  );

  return new Response(JSON.stringify(indice), {
    headers: { 'Content-Type': 'application/json' },
  });
};
