import { useState } from 'react';
import { whatsappUrl, trackWhatsAppClick } from '../../lib/contato';

const LINKS = [
  ['#servicos', 'Serviços'],
  ['#cores', 'Cores'],
  ['#praia', 'Piscina Praia'],
  ['#empresa', 'A empresa'],
  ['#metodo', 'Método Americano'],
  ['#arquitetos', 'Arquitetos'],
  ['#duvidas', 'Dúvidas'],
];

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header style={{ position: "sticky", top: "0", zIndex: "30", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #E5ECF3" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <a href="#topo" style={{ display: "flex" }}><img src="/images/site/logo-azul.png" alt="Brothers Pool Brasil" style={{ height: "68px", width: "auto" }} /></a>
        <nav className="nav" aria-label="Menu principal" style={{ display: "flex", gap: "24px", fontSize: "14px", fontWeight: "500" }}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} style={{ textDecoration: "none", color: "#0F172A" }}>{label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <a className="btn" href={whatsappUrl("Olá! Quero um orçamento para minha piscina.")} style={{ background: "#00D2D2", color: "#00254A", textDecoration: "none", fontWeight: "700", fontSize: "14px", padding: "12px 20px", borderRadius: "999px", whiteSpace: "nowrap", minHeight: "44px", display: "inline-flex", alignItems: "center" }} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('cabecalho')}>Pedir orçamento</a>
          <button type="button" className="menuBtn" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)} style={{ width: "44px", height: "44px", borderRadius: "12px", border: "1px solid #DCE6EF", background: "#FFFFFF", color: "#00254A", fontSize: "22px", cursor: "pointer", alignItems: "center", justifyContent: "center" }}>{aberto ? '✕' : '☰'}</button>
        </div>
      </div>
      {aberto && (
        <nav className="menuMobile" aria-label="Menu" style={{ borderTop: "1px solid #E5ECF3", background: "#FFFFFF", padding: "8px 24px 16px", flexDirection: "column" }}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setAberto(false)} style={{ textDecoration: "none", color: "#00254A", fontWeight: "600", padding: "12px 0", borderBottom: "1px solid #F1F5F9" }}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
