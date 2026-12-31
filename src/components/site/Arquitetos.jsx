import { whatsappUrl, cliqueWhatsApp } from '../../lib/contato';

export default function Arquitetos() {
  return (
    <section id="arquitetos" className="sec" style={{ padding: "96px 24px" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", alignItems: "center" }}>
    <img src="/images/site/08-amostrario.webp" srcSet="/images/site/08-amostrario-640.webp 640w, /images/site/08-amostrario.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Amostras de cores de Plaster sobre projeto de piscina" style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover", borderRadius: "20px" }} />
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
    <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Para arquitetos e engenheiros</p>
    <h2 style={{ fontSize: "46px", lineHeight: "1.08" }}>Especifique Plaster com quem executa</h2>
    <ul style={{ margin: "0", paddingLeft: "18px", fontSize: "16px", lineHeight: "2", color: "#334155" }}>
    <li>Amostrário físico entregue no escritório</li><li>Arquivos técnicos e detalhes para projeto</li><li>Acompanhamento na obra, do contrapiso à entrega</li><li>Prazo de aplicação previsível para o cronograma</li></ul>
    <a className="btn" href={whatsappUrl("Olá! Sou arquiteto(a) e quero o amostrário.")} style={{ alignSelf: "flex-start", background: "#003B73", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", padding: "14px 24px", borderRadius: "999px", minHeight: "48px", display: "inline-flex", alignItems: "center" }} target="_blank" rel="noopener noreferrer" onClick={cliqueWhatsApp('arquitetos', "Olá! Sou arquiteto(a) e quero o amostrário.")}>Pedir amostrário</a>
    </div>
    </div>
    </section>
  );
}
