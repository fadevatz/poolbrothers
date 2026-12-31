import { useEffect, useState } from 'react';
import { whatsappUrl, cliqueWhatsApp } from '../../lib/contato';

const LINKS = [
  ['#servicos', 'Serviços'],
  ['#cores', 'Cores'],
  ['#praia', 'Piscina Praia'],
  ['#empresa', 'A empresa'],
  ['#metodo', 'Método Americano'],
  ['#arquitetos', 'Arquitetos'],
  ['#duvidas', 'Dúvidas'],
];

// Em cima do vídeo: sem fundo e letras brancas.
// Ao rolar para a próxima seção: fundo branco e letras escuras.
export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const aoRolar = () => {
      const hero = document.getElementById('topo');
      const limite = hero ? hero.offsetHeight - 90 : 40;
      setRolou(window.scrollY > limite);
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRolar);
    return () => {
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', aoRolar);
    };
  }, []);

  const solido = rolou || aberto;
  const corLink = solido ? '#0F172A' : '#FFFFFF';

  return (
    <header className={`topo-menu ${solido ? 'solido' : 'transparente'}`} style={{ position: "fixed", top: "0", left: "0", right: "0", zIndex: "30", background: solido ? "rgba(255,255,255,0.97)" : "linear-gradient(180deg, rgba(0,37,74,0.55) 0%, rgba(0,37,74,0) 100%)", borderBottom: solido ? "1px solid #E5ECF3" : "1px solid transparent", boxShadow: solido ? "0 6px 24px -12px rgba(0,37,74,0.25)" : "none", transition: "background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <a href="#topo" style={{ display: "inline-flex", alignItems: "center", background: "#FFFFFF", borderRadius: "16px", padding: "4px 10px", boxShadow: solido ? "none" : "0 6px 20px rgba(0,0,0,0.18)" }}>
          <img src="/images/site/logo-azul.webp" width="177" height="120" decoding="async" alt="Brothers Pool Brasil" style={{ height: "60px", width: "auto" }} />
        </a>
        <nav className="nav" aria-label="Menu principal" style={{ display: "flex", gap: "24px", fontSize: "14px", fontWeight: "600" }}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="navLink" style={{ textDecoration: "none", color: corLink, textShadow: solido ? "none" : "0 1px 8px rgba(0,0,0,0.35)", transition: "color 0.35s ease" }}>{label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <a className="btn" href={whatsappUrl("Olá! Quero um orçamento para minha piscina.")} style={{ background: "#00D2D2", color: "#00254A", textDecoration: "none", fontWeight: "700", fontSize: "14px", padding: "12px 20px", borderRadius: "999px", whiteSpace: "nowrap", minHeight: "44px", display: "inline-flex", alignItems: "center" }} target="_blank" rel="noopener noreferrer" onClick={cliqueWhatsApp('cabecalho', "Olá! Quero um orçamento para minha piscina.")}>Pedir orçamento</a>
          <button type="button" className="menuBtn" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)} style={{ width: "44px", height: "44px", borderRadius: "12px", border: solido ? "1px solid #DCE6EF" : "1px solid rgba(255,255,255,0.6)", background: solido ? "#FFFFFF" : "rgba(255,255,255,0.12)", color: solido ? "#00254A" : "#FFFFFF", fontSize: "22px", cursor: "pointer", alignItems: "center", justifyContent: "center" }}>{aberto ? '✕' : '☰'}</button>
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
