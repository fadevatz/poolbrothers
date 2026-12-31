import { useEffect, useState } from 'react';
import { whatsappUrl, cliqueWhatsApp } from '../../lib/contato';

export default function Hero() {
  // No celular mostramos só a foto (carrega rápido no 4G); o vídeo entra a partir de 768px,
  // depois que a página já apareceu, e nunca com "economia de dados" ligada.
  const [videoOn, setVideoOn] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!desktop || saveData) return;
    const t = setTimeout(() => setVideoOn(true), 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <section id="topo" style={{ position: "relative", minHeight: "720px", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
    <img src="/images/site/hero.webp" srcSet="/images/site/hero-768.webp 768w, /images/site/hero.webp 1600w" sizes="100vw" fetchpriority="high" decoding="async" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
    {videoOn && (
    <video ref={(v) => { if (v) v.muted = true; }} preload="metadata" src="/videos/hero_pool_video.mp4" poster="/images/site/hero.webp" autoPlay muted playsInline aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}></video>
    )}
    <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(0,37,74,0.88) 0%, rgba(0,37,74,0.55) 50%, rgba(0,37,74,0.05) 100%)" }}></div>
    <div className="heroTxt" style={{ position: "relative", maxWidth: "1240px", width: "100%", margin: "0 auto", padding: "96px 24px 72px", color: "#FFFFFF" }}>
    <p style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase", color: "#7FF0F0" }}>O Autêntico Método Americano.</p>
    <h1 style={{ fontSize: "72px", lineHeight: "1.02", color: "#FFFFFF", fontWeight: "600", maxWidth: "760px", marginTop: "16px" }}>Sua piscina com <span style={{ fontStyle: "italic", color: "#7FF0F0" }}>cara de resort.</span></h1>
    <p style={{ fontSize: "19px", lineHeight: "1.6", maxWidth: "600px", marginTop: "24px", color: "#E6F0F8" }}>Trouxemos para o Brasil a tecnologia EUA que é sucesso no mercado norte-americano. Acabamento contínuo em Plaster de quartzo, sem emendas, sem rejuntes e com aplicação concluída em até 1 dia.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
    <a className="btn" href={whatsappUrl("Olá! Quero um orçamento para minha piscina.")} style={{ background: "#00D2D2", color: "#00254A", textDecoration: "none", fontWeight: "700", padding: "16px 28px", borderRadius: "999px", minHeight: "52px", display: "inline-flex", alignItems: "center" }} target="_blank" rel="noopener noreferrer" onClick={cliqueWhatsApp('hero', "Olá! Quero um orçamento para minha piscina.")}>Pedir orçamento no WhatsApp</a>
    <a href="#situacao" style={{ border: "1.5px solid rgba(255,255,255,0.7)", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", padding: "16px 28px", borderRadius: "999px", minHeight: "52px", display: "inline-flex", alignItems: "center" }}>Descobrir o serviço ideal</a>
    </div>
    <p style={{ fontSize: "14px", color: "#C9D8E6", marginTop: "18px" }}>Atendemos SP, PR e SC</p>
    </div>
    </section>
  );
}
