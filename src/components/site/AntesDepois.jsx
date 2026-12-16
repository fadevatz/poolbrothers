export default function AntesDepois() {
  return (
    <section id="obras" className="sec" style={{ padding: "96px 24px", background: "#F4F8FA" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
    <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Resultado</p>
    <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px" }}>Antes e depois</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginTop: "40px" }}>
    <figure style={{ margin: "0", position: "relative" }}><img src="/images/site/14-antes.jpg" alt="Piscina antes da reforma" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "20px", display: "block" }} /><figcaption style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#00254A", fontWeight: "700", fontSize: "13px", padding: "6px 14px", borderRadius: "999px" }}>Antes</figcaption></figure>
    <figure style={{ margin: "0", position: "relative" }}><img src="/images/site/15-depois.jpg" alt="Piscina depois do Plaster" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "20px", display: "block" }} /><figcaption style={{ position: "absolute", top: "16px", left: "16px", background: "#00D2D2", color: "#00254A", fontWeight: "700", fontSize: "13px", padding: "6px 14px", borderRadius: "999px" }}>Depois</figcaption></figure>
    </div>
    
    
    <div style={{ marginTop: "64px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
    <blockquote style={{ margin: "0", background: "#FFFFFF", borderRadius: "20px", padding: "28px", border: "1px solid #DCE6EF" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontStyle: "italic", lineHeight: "1.35", color: "#00254A" }}>“A equipe aplicou o Plaster em um dia e no fim de semana a família já estava na piscina. O toque é macio e a água ficou com cor de praia.”</p><p style={{ fontSize: "14px", color: "#475569", marginTop: "16px" }}>Ricardo M. · Alphaville, SP</p></blockquote>
    <blockquote style={{ margin: "0", background: "#FFFFFF", borderRadius: "20px", padding: "28px", border: "1px solid #DCE6EF" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontStyle: "italic", lineHeight: "1.35", color: "#00254A" }}>“A piscina perdia água havia anos. Com a Tela Armada o nível parou de baixar e não precisamos quebrar nada.”</p><p style={{ fontSize: "14px", color: "#475569", marginTop: "16px" }}>Fernanda L. · Londrina, PR</p></blockquote>
    <blockquote style={{ margin: "0", background: "#FFFFFF", borderRadius: "20px", padding: "28px", border: "1px solid #DCE6EF" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontStyle: "italic", lineHeight: "1.35", color: "#00254A" }}>“Recebi o amostrário no escritório, a equipe cumpriu o prazo do cronograma e o cliente aprovou a cor na primeira visita.”</p><p style={{ fontSize: "14px", color: "#475569", marginTop: "16px" }}>Arq. Paula S. · Balneário Camboriú, SC</p></blockquote>
    </div>
    </div>
    </section>
  );
}
