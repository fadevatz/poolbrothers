export const FAQ = [
  { q: 'Quanto tempo minha piscina fica parada?', a: 'A aplicação do Plaster leva até 1 dia. O prazo total, com preparo e enchimento, é informado na visita técnica.' },
  { q: 'Dá para aplicar Plaster na minha piscina de pastilha?', a: 'Na maioria dos casos, sim. Avaliamos a estrutura na visita técnica e indicamos o preparo necessário.' },
  { q: 'Plaster ou Tela Armada: qual escolher?', a: 'Plaster para piscina nova ou estrutura firme. Tela Armada quando há vazamento, trincas ou movimento do solo.' },
  { q: 'Vocês fazem Piscina Praia para parques aquáticos e resorts?', a: 'Sim. O revestimento de areia colorida serve para prainhas, splash pads, hotéis, resorts e casas, nas áreas seca e molhada.' },
  { q: 'Quais regiões vocês atendem?', a: 'Atendemos São Paulo, Paraná e Santa Catarina. Fale com a gente pelo WhatsApp para confirmar a sua cidade.' },
  { q: 'Como peço o orçamento?', a: 'Pelo WhatsApp, com fotos da piscina e a cidade. Respondemos e agendamos a visita técnica.' },
];

export default function Duvidas() {
  return (
    <section id="duvidas" className="sec" style={{ padding: "96px 24px", background: "#F4F8FA" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>
        <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Dúvidas frequentes</p>
        <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px", marginBottom: "32px" }}>Antes de pedir o orçamento</h2>
        {FAQ.map((f) => (
          <details key={f.q} style={{ background: "#FFFFFF", border: "1px solid #DCE6EF", borderRadius: "16px", marginBottom: "12px" }}>
            <summary style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", gap: "16px", fontWeight: "600", fontSize: "17px", color: "#00254A" }}>{f.q}<span className="pl" aria-hidden="true" style={{ color: "#007375", fontSize: "22px", lineHeight: "1", transition: "transform .2s" }}>+</span></summary>
            <p style={{ padding: "0 24px 22px", fontSize: "15px", lineHeight: "1.65", color: "#475569" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
