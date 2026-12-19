// Usado só no build: gera o HTML do site para o Google ler o conteúdo
// sem precisar rodar JavaScript (pré-renderização). Ver scripts/prerender.mjs.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { FAQ } from './components/site/Duvidas.jsx';

export function render() {
  return renderToString(<App />);
}

// Dados estruturados de perguntas frequentes, gerados a partir da mesma lista
// da seção "Dúvidas" (assim nunca ficam diferentes do que aparece no site).
export function faqJsonLd() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });
}
