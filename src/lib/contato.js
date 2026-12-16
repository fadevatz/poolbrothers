// Dados de contato e rastreamento centralizados.
// Para trocar o número, altere só aqui.

export const WHATSAPP_NUMBER = '5543999228004'; // (43) 99922-8004
export const WHATSAPP_DISPLAY = '+55 (43) 99922-8004';
export const INSTAGRAM_URL = 'https://www.instagram.com/brotherspoolbrasil/';

// Endpoint opcional para também guardar o lead (planilha, e-mail, CRM).
// Defina VITE_LEAD_ENDPOINT no build (ex.: webhook do Google Apps Script,
// Make/Zapier ou Formspree). Sem ele, o lead segue só pelo WhatsApp.
export const LEAD_ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || '';

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Envia eventos para o dataLayer do Google Tag Manager.
// GA4 e Pixel da Meta são configurados dentro do GTM a partir destes eventos.
export function trackEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function trackWhatsAppClick(origem) {
  trackEvent('whatsapp_click', { origem });
}

// Monta a mensagem, registra o evento, envia ao endpoint (se houver)
// e abre o WhatsApp com os dados preenchidos.
export function enviarLead({ formulario, campos }) {
  const linhas = Object.entries(campos)
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `*${k}:* ${String(v).trim()}`);

  const mensagem = [
    formulario === 'arquitetos'
      ? 'Olá! Sou arquiteto(a)/engenheiro(a) e quero receber o caderno especificador e amostras da Brothers Pool Brasil.'
      : 'Olá! Quero solicitar um orçamento / visita técnica da Brothers Pool Brasil.',
    '',
    ...linhas,
  ].join('\n');

  trackEvent('generate_lead', { formulario });

  if (LEAD_ENDPOINT) {
    try {
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          formulario,
          ...campos,
          pagina: window.location.href,
          data: new Date().toISOString(),
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (_) {
      /* o WhatsApp abaixo continua funcionando */
    }
  }

  const url = whatsappUrl(mensagem);
  // Sem 'noopener' nos parâmetros: com ele o window.open devolve null e não
  // dá para saber se o navegador bloqueou a janela.
  const janela = window.open(url, '_blank');
  if (janela) janela.opener = null;
  else window.location.href = url;
  return url;
}
