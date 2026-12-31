// Dados de contato e rastreamento centralizados.
// Para trocar o número, altere só aqui.

export const WHATSAPP_NUMBER = '5543999228004'; // (43) 99922-8004
export const WHATSAPP_DISPLAY = '+55 (43) 99922-8004';
export const INSTAGRAM_URL = 'https://www.instagram.com/brotherspoolbrasil/';

// Webhook do n8n que guarda o clique (código + origem) para o rastreio de
// contatos do WhatsApp. VITE_LEAD_ENDPOINT no build substitui este endereço.
export const LEAD_ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || 'https://n8n.devatz.cloud/webhook/bpb-site-cliques';

// ---------- Rastreio de origem (Google Ads, Meta, UTM) ----------
// Guarda gclid/UTM da primeira visita com anúncio por 90 dias e gera um
// código curto por visita. O código vai no fim da mensagem do WhatsApp e no
// aviso enviado ao LEAD_ENDPOINT (n8n). Quando a mensagem chega no WhatsApp,
// o n8n acha o código e liga nome + telefone à origem do clique.
const PARAMS_ORIGEM = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const CHAVE_ORIGEM = 'bp_origem';
const NOVENTA_DIAS = 90 * 24 * 60 * 60 * 1000;

function lerStorage(storage, chave) {
  try { return JSON.parse(storage.getItem(chave) || 'null'); } catch (_) { return null; }
}
function gravarStorage(storage, chave, valor) {
  try { storage.setItem(chave, JSON.stringify(valor)); } catch (_) { /* modo privado */ }
}

function capturarOrigem() {
  if (typeof window === 'undefined') return;
  const url = new URLSearchParams(window.location.search);
  const achados = {};
  PARAMS_ORIGEM.forEach((p) => { if (url.get(p)) achados[p] = url.get(p); });
  if (Object.keys(achados).length) {
    gravarStorage(window.localStorage, CHAVE_ORIGEM, {
      ...achados,
      entrada: window.location.href,
      referencia: document.referrer || '',
      data_entrada: Date.now(),
    });
  }
}
capturarOrigem();

export function getOrigem() {
  if (typeof window === 'undefined') return {};
  const o = lerStorage(window.localStorage, CHAVE_ORIGEM);
  if (!o || Date.now() - o.data_entrada > NOVENTA_DIAS) return {};
  let canal = 'outro';
  if (o.gclid || o.gbraid || o.wbraid || /google/i.test(o.utm_source || '')) canal = 'google_ads';
  else if (o.fbclid || /facebook|instagram|meta/i.test(o.utm_source || '')) canal = 'meta';
  return { canal, ...o };
}

export function getCodigo() {
  if (typeof window === 'undefined') return '';
  let c = lerStorage(window.sessionStorage, 'bp_codigo');
  if (!c) {
    const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    c = 'BP' + Array.from({ length: 5 }, () => letras[Math.floor(Math.random() * letras.length)]).join('');
    gravarStorage(window.sessionStorage, 'bp_codigo', c);
  }
  return c;
}

function avisarEndpoint(dados) {
  if (!LEAD_ENDPOINT) return;
  const corpo = JSON.stringify({
    ...dados,
    codigo: getCodigo(),
    ...getOrigem(),
    pagina: window.location.href,
    data_clique: new Date().toISOString(),
  });
  try {
    const blob = new Blob([corpo], { type: 'text/plain;charset=utf-8' });
    if (navigator.sendBeacon && navigator.sendBeacon(LEAD_ENDPOINT, blob)) return;
    fetch(LEAD_ENDPOINT, { method: 'POST', mode: 'no-cors', body: corpo, keepalive: true }).catch(() => {});
  } catch (_) {
    /* o WhatsApp continua funcionando */
  }
}

export function whatsappUrl(message) {
  const codigo = getCodigo();
  const texto = codigo ? `${message}\n\n(código ${codigo})` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

// Envia eventos para o dataLayer do Google Tag Manager.
// GA4 e Pixel da Meta são configurados dentro do GTM a partir destes eventos.
export function trackEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function trackWhatsAppClick(origem) {
  trackEvent('whatsapp_click', { origem, codigo: getCodigo() });
  avisarEndpoint({ tipo: 'whatsapp_click', origem });
}

// Handler de clique dos botões de WhatsApp. A página vem pré-renderizada sem
// o código da visita (no build não há sessionStorage) e a hidratação do React
// não troca o href, então o link é refeito na hora do clique, já com o código.
export function cliqueWhatsApp(origem, message) {
  return (e) => {
    if (e && e.currentTarget) e.currentTarget.href = whatsappUrl(message);
    trackWhatsAppClick(origem);
  };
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

  trackEvent('generate_lead', { formulario, codigo: getCodigo() });
  avisarEndpoint({ tipo: 'formulario', formulario, ...campos });

  const url = whatsappUrl(mensagem);
  // Sem 'noopener' nos parâmetros: com ele o window.open devolve null e não
  // dá para saber se o navegador bloqueou a janela.
  const janela = window.open(url, '_blank');
  if (janela) janela.opener = null;
  else window.location.href = url;
  return url;
}
