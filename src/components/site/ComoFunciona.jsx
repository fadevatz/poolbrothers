export default function ComoFunciona() {
  return (
    <section id="como" className="sec" style={{ padding: "96px 24px" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
    <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Como funciona</p>
    <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px" }}>Do primeiro contato ao primeiro mergulho</h2>
    <ol style={{ listStyle: "none", margin: "48px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
    <li style={{ background: "#F4F8FA", borderRadius: "20px", padding: "28px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontStyle: "italic", color: "#007375", lineHeight: "1" }}>01</p><h3 style={{ fontSize: "26px", marginTop: "12px" }}>Conversa no WhatsApp</h3><p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569", marginTop: "8px" }}>Você manda fotos e medidas aproximadas. Respondemos com uma primeira orientação.</p></li>
    <li style={{ background: "#F4F8FA", borderRadius: "20px", padding: "28px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontStyle: "italic", color: "#007375", lineHeight: "1" }}>02</p><h3 style={{ fontSize: "26px", marginTop: "12px" }}>Visita técnica</h3><p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569", marginTop: "8px" }}>Avaliamos estrutura, vazamentos e equipamentos no local.</p></li>
    <li style={{ background: "#F4F8FA", borderRadius: "20px", padding: "28px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontStyle: "italic", color: "#007375", lineHeight: "1" }}>03</p><h3 style={{ fontSize: "26px", marginTop: "12px" }}>Proposta e cor</h3><p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569", marginTop: "8px" }}>Você recebe o orçamento, escolhe a cor pelo amostrário e agenda a data.</p></li>
    <li style={{ background: "#F4F8FA", borderRadius: "20px", padding: "28px" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontStyle: "italic", color: "#007375", lineHeight: "1" }}>04</p><h3 style={{ fontSize: "26px", marginTop: "12px" }}>Aplicação e entrega</h3><p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569", marginTop: "8px" }}>Equipe própria aplica, limpa a área e orienta o primeiro enchimento.</p></li>
    </ol>
    </div>
    </section>
  );
}
