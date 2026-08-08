// A conversão primordial do site: gerar conversa qualificada no WhatsApp.
const NUMERO = '5551997662698';

export const MENSAGEM_GENERICA = 'Olá! Vim pelo site da HEAL. Pode me ajudar?';

export function linkWhatsApp(mensagem: string = MENSAGEM_GENERICA): string {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export function linkWhatsAppPeca(nomePeca: string): string {
  return linkWhatsApp(`Olá! Tenho interesse no ${nomePeca}. Pode me ajudar?`);
}

// Mensagem do botão flutuante quando o usuário está numa página de peça
export function mensagemFloatModelo(modelo: string): string {
  return `Olá! Vim pelo site da HEAL e estou interessado no modelo ${modelo}. Pode me ajudar?`;
}
