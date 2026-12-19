export default function AntesDepois() {
  return (
    <section id="obras" className="sec" style={{ padding: "96px 24px", background: "#F4F8FA" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
    <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Resultado</p>
    <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px" }}>Antes e depois</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginTop: "40px" }}>
    <figure style={{ margin: "0", position: "relative" }}><img src="/images/site/14-antes.webp" srcSet="/images/site/14-antes-640.webp 640w, /images/site/14-antes.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Imagem ilustrativa: piscina antes da reforma" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "20px", display: "block" }} /><figcaption style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#00254A", fontWeight: "700", fontSize: "13px", padding: "6px 14px", borderRadius: "999px" }}>Antes</figcaption></figure>
    <figure style={{ margin: "0", position: "relative" }}><img src="/images/site/15-depois.webp" srcSet="/images/site/15-depois-640.webp 640w, /images/site/15-depois.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Imagem ilustrativa: piscina depois do Plaster" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "20px", display: "block" }} /><figcaption style={{ position: "absolute", top: "16px", left: "16px", background: "#00D2D2", color: "#00254A", fontWeight: "700", fontSize: "13px", padding: "6px 14px", borderRadius: "999px" }}>Depois</figcaption></figure>
    </div>
    
    
    <p style={{ fontSize: "13px", color: "#556377", marginTop: "12px" }}>Imagens ilustrativas. Em breve, fotos de obras da Brothers Pool Brasil.</p>
    {/* Depoimentos provisórios removidos em 18/12: voltar aqui só com depoimentos reais e autorizados pelo cliente. */}
    </div>
    </section>
  );
}
