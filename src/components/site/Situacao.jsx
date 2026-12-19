import { useState } from 'react';
import { whatsappUrl, trackWhatsAppClick } from '../../lib/contato';

const OPCOES = [
  {
    id: 'nova',
    label: 'Estou construindo uma piscina',
    img: '/images/site/02-jateamento.webp',
    titulo: 'Plaster na piscina nova',
    texto: 'Revestimento jateado numa peça só, aplicado em até 1 dia. Você ganha água turquesa, toque aveludado e nenhum rejunte para manter.',
    msg: 'Olá! Estou construindo uma piscina e quero orçamento de Plaster.',
  },
  {
    id: 'velha',
    label: 'Pastilha soltando ou rejunte escuro',
    img: '/images/site/12-pastilha-v2.webp',
    titulo: 'Troca de pastilha por Plaster',
    texto: 'Tiramos a pastilha que solta e o rejunte escuro e entregamos um acabamento liso de resort, com obra limpa e rápida.',
    msg: 'Olá! Quero trocar a pastilha da minha piscina por Plaster.',
  },
  {
    id: 'vaza',
    label: 'Piscina perde água ou tem trincas',
    img: '/images/site/13-vazamento-v2.webp',
    titulo: 'Reforma com Tela Armada',
    texto: 'Uma membrana reforçada reveste a piscina inteira e acaba com o vazamento, mesmo com trincas, sem demolir a estrutura.',
    msg: 'Olá! Minha piscina perde água e quero orçamento de Tela Armada.',
  },
  {
    id: 'aquece',
    label: 'Quero usar no inverno',
    img: '/images/site/07-aquecida.webp',
    titulo: 'Aquecimento e automação',
    texto: 'Trocador de calor inverter, ozônio e LED, com controle pelo celular. Água quente no inverno e menos tempo cuidando da piscina.',
    msg: 'Olá! Quero orçamento de aquecimento e automação para minha piscina.',
  },
];

export default function Situacao() {
  const [sel, setSel] = useState('nova');
  const rec = OPCOES.find((o) => o.id === sel);
  return (
    <section id="situacao" className="sec" style={{ padding: "96px 24px", background: "#F4F8FA" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
        <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#007375" }}>Comece pelo problema</p>
        <h2 style={{ fontSize: "52px", lineHeight: "1.08", marginTop: "12px", maxWidth: "760px" }}>Qual é a situação da sua piscina hoje?</h2>
        <div role="tablist" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
          {OPCOES.map((o) => {
            const on = o.id === sel;
            return (
              <button key={o.id} type="button" role="tab" aria-selected={on} onClick={() => setSel(o.id)} style={{ minHeight: "48px", padding: "12px 22px", borderRadius: "999px", font: "inherit", fontSize: "15px", fontWeight: "600", cursor: "pointer", background: on ? "#003B73" : "#FFFFFF", color: on ? "#FFFFFF" : "#00254A", border: `1.5px solid ${on ? "#003B73" : "#BFD0E0"}` }}>{o.label}</button>
            );
          })}
        </div>
        <div style={{ marginTop: "28px", background: "#FFFFFF", border: "1px solid #DCE6EF", borderRadius: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", overflow: "hidden" }}>
          <img src={rec.img} srcSet={`${rec.img.replace('.webp', '-640.webp')} 640w, ${rec.img} 1280w`} sizes="(max-width: 768px) 100vw, 640px" loading="lazy" decoding="async" alt={rec.titulo} style={{ width: "100%", height: "100%", minHeight: "280px", objectFit: "cover" }} />
          <div style={{ padding: "40px", display: "flex", flexDirection: "column", gap: "16px", justifyContent: "center" }}>
            <p style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8102E" }}>Indicamos</p>
            <h3 style={{ fontSize: "38px", lineHeight: "1.1" }}>{rec.titulo}</h3>
            <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#334155" }}>{rec.texto}</p>
            <a className="btn" href={whatsappUrl(rec.msg)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick(`situacao_${rec.id}`)} style={{ alignSelf: "flex-start", background: "#003B73", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", padding: "14px 24px", borderRadius: "999px", minHeight: "48px", display: "inline-flex", alignItems: "center" }}>Pedir orçamento deste serviço</a>
          </div>
        </div>
      </div>
    </section>
  );
}
