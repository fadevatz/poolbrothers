import { useState } from 'react';
import { enviarLead, WHATSAPP_DISPLAY, INSTAGRAM_URL } from '../../lib/contato';

const SERVICOS = [
  'Revestir piscina nova (Plaster)',
  'Reformar piscina antiga',
  'Resolver vazamento (Tela Armada)',
  'Piscina Praia (areia colorida)',
  'Aquecimento e automação',
  'Sou arquiteto(a) / engenheiro(a)',
];

const campo = { height: "48px", border: "1px solid #CBD5E1", borderRadius: "10px", padding: "0 14px", font: "inherit", fontWeight: "400", background: "#FFFFFF", color: "#0F172A" };
const rotulo = { display: "grid", gap: "6px", fontSize: "14px", fontWeight: "600" };

export default function ContatoFinal() {
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [servico, setServico] = useState(SERVICOS[0]);

  function enviar(e) {
    e.preventDefault();
    enviarLead({
      formulario: servico.startsWith('Sou arquiteto') ? 'arquitetos' : 'orcamento',
      campos: { Nome: nome, Cidade: cidade, Serviço: servico },
    });
  }

  return (
    <section id="contato" className="sec" style={{ padding: "96px 24px", background: "linear-gradient(180deg, #0F4F8E 0%, #012861 100%)", color: "#FFFFFF" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "56px", lineHeight: "1.05", color: "#FFFFFF" }}>Pronto para ter um <span style={{ fontStyle: "italic", color: "#7FF0F0" }}>resort em casa?</span></h2>
          <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#D6E4F0", marginTop: "18px", maxWidth: "480px" }}>Conte como está sua piscina, fale agora com nossa equipe no WhatsApp.</p>
          <p style={{ fontSize: "15px", color: "#D6E4F0", marginTop: "24px" }}>WhatsApp {WHATSAPP_DISPLAY} · <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#7FF0F0" }}>@brotherspoolbrasil</a></p>
        </div>
        <form onSubmit={enviar} style={{ background: "#FFFFFF", borderRadius: "20px", padding: "32px", display: "grid", gap: "14px", color: "#0F172A" }}>
          <label style={rotulo}>Nome<input type="text" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" autoComplete="name" style={campo} /></label>
          <label style={rotulo}>Cidade<input type="text" required value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Ex.: Londrina, Alphaville" autoComplete="address-level2" style={campo} /></label>
          <label style={rotulo}>O que você precisa?
            <select value={servico} onChange={(e) => setServico(e.target.value)} style={{ ...campo, padding: "0 12px" }}>
              {SERVICOS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <button type="submit" className="btn" style={{ height: "52px", border: "0", borderRadius: "999px", background: "#00D2D2", color: "#00254A", font: "inherit", fontWeight: "700", fontSize: "16px", cursor: "pointer", marginTop: "6px" }}>Enviar pelo WhatsApp</button>
          <p style={{ fontSize: "12px", color: "#556377", textAlign: "center" }}>Abre o WhatsApp com seus dados preenchidos.</p>
        </form>
      </div>
    </section>
  );
}
