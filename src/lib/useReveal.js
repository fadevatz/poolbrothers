import { useEffect } from 'react';

// Animação de entrada ao rolar a página: os elementos aparecem subindo
// suavemente quando entram na tela. Respeita "reduzir movimento" do sistema.
const ALVOS = [
  '.bp section h2',
  '.bp section > div > div > p',
  '.bp section article',
  '.bp section blockquote',
  '.bp section figure',
  '.bp section li',
  '.bp section details',
  '.bp section form',
  '.bp section img',
  '.bp main > div > div > div',
].join(',');

export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const todos = new Set(
      [...document.querySelectorAll(ALVOS)].filter((el) => !el.closest('#topo'))
    );
    // Anima só o elemento de fora: um card anima inteiro, não a imagem dentro dele.
    const temPaiAnimado = (el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (todos.has(p)) return true;
      return false;
    };
    const els = [...todos].filter((el) => !temPaiAnimado(el));

    els.forEach((el) => {
      const irmaos = [...el.parentElement.children].filter((c) => els.includes(c));
      const i = Math.max(0, irmaos.indexOf(el));
      el.classList.add('rv');
      el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
    });

    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            el.classList.add('rv-on');
            io.unobserve(el);
            // Depois que entrou, tira o atraso para o efeito de passar o mouse ficar imediato.
            setTimeout(() => { el.style.transitionDelay = ''; }, 1400);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
