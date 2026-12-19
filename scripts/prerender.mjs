// Pré-renderização: coloca o HTML da página dentro de <div id="root"> no
// dist/index.html. Assim buscadores e prévias de link (WhatsApp, Facebook)
// veem todo o texto do site já no HTML. O React assume a página no navegador
// com hydrateRoot (src/main.jsx).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arquivoHtml = path.join(raiz, 'dist', 'index.html');
const pastaSsr = path.join(raiz, 'dist-ssr');

const { render, faqJsonLd } = await import(pathToFileURL(path.join(pastaSsr, 'entry-server.js')).href);
const html = await readFile(arquivoHtml, 'utf8');
const marcador = '<div id="root"></div>';
if (!html.includes(marcador)) throw new Error('Marcador <div id="root"></div> não encontrado no dist/index.html');

const conteudo = render();
const faq = `<script type="application/ld+json">${faqJsonLd().replace(/</g, '\\u003c')}</script>`;
const final = html
  .replace(marcador, () => `<div id="root">${conteudo}</div>`)
  .replace("</head>", () => `${faq}\n  </head>`);
await writeFile(arquivoHtml, final);
await rm(pastaSsr, { recursive: true, force: true });
console.log(`Pré-renderização ok: ${Math.round(conteudo.length / 1024)} KB de HTML no index.html`);
