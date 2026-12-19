export default function Servicos() {
  return (
    <section id="servicos" className="sec" style={{ padding: "96px 24px" }}>
    <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
    <div style={{ maxWidth: "680px" }}><p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Serviços</p>
    <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px" }}>Escolha pelo problema que <span style={{ fontStyle: "italic", color: "#007375" }}>você quer resolver</span></h2></div>
    <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#475569", maxWidth: "420px" }}>Da piscina nova à antiga que perde água, cada serviço resolve uma situação diferente.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginTop: "48px" }}>
    
    <article style={{ border: "1px solid #DCE6EF", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
    <img src="/images/site/04-agua.webp" srcSet="/images/site/04-agua-640.webp 640w, /images/site/04-agua.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Água turquesa sobre Plaster" style={{ width: "100%", height: "220px", objectFit: "cover" }} />
    <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px", flexGrow: "1" }}>
    <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8102E" }}>Mais procurado</p>
    <h3 style={{ fontSize: "32px" }}>Plaster</h3>
    <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>Revestimento mineral jateado numa peça só, sem emendas. É o acabamento das piscinas de alto padrão nos EUA.</p>
    <ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", lineHeight: "1.9", color: "#0F172A" }}>
    <li>Piscina pronta muito mais rápido</li><li>Sem rejunte para limpar ou trocar</li><li>Toque macio para pés e mãos</li><li>Água com cor de praia caribenha</li></ul>
    <p style={{ fontSize: "14px", color: "#475569", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #EEF2F6" }}><strong style={{ color: "#00254A" }}>Ideal para:</strong> piscina nova ou troca de pastilha/azulejo.</p>
    </div>
    </article>
    
    <article style={{ border: "1px solid #DCE6EF", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
    <img src="/images/site/06-tela-armada.webp" srcSet="/images/site/06-tela-armada-640.webp 640w, /images/site/06-tela-armada.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Piscina reformada com Tela Armada" style={{ width: "100%", height: "220px", objectFit: "cover" }} />
    <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px", flexGrow: "1" }}>
    <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8102E" }}>Fim do vazamento</p>
    <h3 style={{ fontSize: "32px" }}>Tela Armada</h3>
    <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>Membrana de PVC reforçada que reveste e impermeabiliza a piscina antiga de uma vez.</p>
    <ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", lineHeight: "1.9", color: "#0F172A" }}>
    <li>Acaba com vazamentos e infiltrações</li><li>Aguenta trincas e movimento do solo</li><li>Sem quebrar a piscina inteira</li><li>Texturas modernas (pedra, areia)</li></ul>
    <p style={{ fontSize: "14px", color: "#475569", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #EEF2F6" }}><strong style={{ color: "#00254A" }}>Ideal para:</strong> piscina antiga com trincas ou perda de água.</p>
    </div>
    </article>
    
    <article style={{ border: "1px solid #DCE6EF", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
    <img src="/images/site/07-aquecida.webp" srcSet="/images/site/07-aquecida-640.webp 640w, /images/site/07-aquecida.webp 1280w" sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt="Piscina aquecida com iluminação" style={{ width: "100%", height: "220px", objectFit: "cover" }} />
    <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px", flexGrow: "1" }}>
    <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8102E" }}>Use o ano todo</p>
    <h3 style={{ fontSize: "32px" }}>Aquecimento e automação</h3>
    <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>Trocador de calor inverter, ozônio, LED e controle pelo celular, dimensionados para a sua piscina.</p>
    <ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", lineHeight: "1.9", color: "#0F172A" }}>
    <li>Água quente também no inverno</li><li>Menos gasto de energia</li><li>Menos cloro e cuidado manual</li><li>Luz e temperatura no celular</li></ul>
    <p style={{ fontSize: "14px", color: "#475569", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #EEF2F6" }}><strong style={{ color: "#00254A" }}>Ideal para:</strong> quem quer conforto e menos manutenção.</p>
    </div>
    </article>
    </div>
    </div>
    </section>
  );
}
