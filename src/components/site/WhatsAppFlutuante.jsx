import { whatsappUrl, cliqueWhatsApp } from '../../lib/contato';

export default function WhatsAppFlutuante() {
  return (
    <a href={whatsappUrl("Olá! Vim pelo site e quero falar com a Brothers Pool Brasil.")} aria-label="Falar no WhatsApp" style={{ position: "fixed", right: "20px", bottom: "20px", width: "60px", height: "60px", borderRadius: "50%", background: "#0E7A3F", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.2)", zIndex: "20" }} target="_blank" rel="noopener noreferrer" onClick={cliqueWhatsApp('whatsapp_flutuante', "Olá! Vim pelo site e quero falar com a Brothers Pool Brasil.")}>
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6L3 21z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2L9 9.5z"></path></svg>
    </a>
  );
}
