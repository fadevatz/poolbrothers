export default function Rodape() {
  return (
    <footer style={{ background: "#012861", color: "#C9D8E6", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "48px 24px", display: "flex", flexWrap: "wrap", gap: "32px", justifyContent: "space-between", alignItems: "center" }}>
    <img src="/images/site/logo-escuro.webp" width="400" height="271" loading="lazy" decoding="async" alt="Brothers Pool Brasil" style={{ width: "200px", height: "auto", borderRadius: "12px" }} />
    <div style={{ fontSize: "14px", lineHeight: "1.9" }}><p>Plaster · Tela Armada · Aquecimento e automação</p><p>Atendemos regiões: SP, PR, SC</p><p>© 2026 Brothers Pool Brasil · CNPJ 69.372.178/0001-60</p></div>
    </div>
    </footer>
  );
}
