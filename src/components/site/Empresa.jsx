export default function Empresa() {
  return (
    <section id="empresa" className="sec" style={{ padding: "96px 24px", background: "#FFFFFF" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "56px", alignItems: "center" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
    <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8102E" }}>Quem somos</p>
    <h2 style={{ fontSize: "52px", lineHeight: "1.06" }}>Experiência americana, <span style={{ fontStyle: "italic", color: "#007375" }}>qualidade brasileira</span></h2>
    <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#334155" }}>A Brothers Pool Brasil nasceu de mais de 25 anos construindo e revestindo piscinas de alto padrão nos Estados Unidos, em Massachusetts, na Flórida e na Califórnia. Trouxemos para o Brasil o mesmo método, o mesmo maquinário e o mesmo padrão de acabamento.</p>
    <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#334155" }}>Somos aplicadores especializados: a equipe que vai à sua casa é a nossa, treinada no método americano, do preparo à entrega.</p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px", marginTop: "8px" }}>
    <div style={{ borderLeft: "3px solid #00D2D2", paddingLeft: "14px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: "600", color: "#00254A" }}>+25 anos</p><p style={{ fontSize: "14px", color: "#475569" }}>em piscinas nos EUA</p></div>
    <div style={{ borderLeft: "3px solid #00D2D2", paddingLeft: "14px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: "600", color: "#00254A" }}>Equipe própria</p><p style={{ fontSize: "14px", color: "#475569" }}>sem terceirizar a aplicação</p></div>
    <div style={{ borderLeft: "3px solid #00D2D2", paddingLeft: "14px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: "600", color: "#00254A" }}>Maquinário</p><p style={{ fontSize: "14px", color: "#475569" }}>próprio, padrão americano</p></div>
    </div>
    </div>
    <div style={{ position: "relative" }}>
    <img src="/images/site/05-maquinario.webp" srcSet="/images/site/05-maquinario-640.webp 640w, /images/site/05-maquinario.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Maquinário de aplicação de Plaster ao lado de uma piscina" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "20px", display: "block" }} />
    <div style={{ position: "absolute", left: "-16px", bottom: "32px", background: "#00254A", color: "#FFFFFF", borderRadius: "16px", padding: "18px 22px", maxWidth: "280px", boxShadow: "0 16px 40px rgba(0,37,74,0.25)" }}><p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#7FF0F0" }}>Nossa missão</p><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontStyle: "italic", lineHeight: "1.3", marginTop: "6px" }}>Uma experiência única e memorável, com qualidade, durabilidade e estética impecável.</p></div>
    </div>
    </div>
    </section>
  );
}
