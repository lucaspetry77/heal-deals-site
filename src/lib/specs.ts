// Rótulos de exibição das chaves típicas do schema da peça.
// Chave desconhecida cai no fallback (a própria chave, capitalizada).
const ROTULOS: Record<string, string> = {
  referencia: 'Referência',
  calibre: 'Calibre',
  movimento: 'Movimento',
  caixa: 'Caixa',
  material: 'Material',
  diametro: 'Diâmetro',
  luneta: 'Luneta',
  mostrador: 'Mostrador',
  cristal: 'Cristal',
  pulseira: 'Pulseira',
  reservaDeMarcha: 'Reserva de marcha',
  condicao: 'Condição',
  procedencia: 'Procedência',
  acompanha: 'Acompanha',
  movimentoResumo: 'Movimento',
};

export function rotularSpec(chave: string): string {
  return ROTULOS[chave] ?? chave.charAt(0).toUpperCase() + chave.slice(1);
}

// Chaves priorizadas no resumo ao lado da foto (o resto vive na ficha técnica).
export const CHAVES_RESUMO = ['calibre', 'movimento', 'diametro', 'caixa', 'referencia'];

// Partes do relógio que o relatório de condição sempre cobre — usadas como
// esqueleto quando a peça ainda não tem `condicao` preenchida.
export const PARTES_CONDICAO = ['caixa', 'mostrador', 'movimento', 'pulseira'];
