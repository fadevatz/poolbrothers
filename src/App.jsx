import React from 'react';
import Cabecalho from './components/site/Cabecalho';
import Hero from './components/site/Hero';
import Numeros from './components/site/Numeros';
import Situacao from './components/site/Situacao';
import Servicos from './components/site/Servicos';
import CoresPlaster from './components/site/CoresPlaster';
import PiscinaPraia from './components/site/PiscinaPraia';
import Empresa from './components/site/Empresa';
import MetodoAmericano from './components/site/MetodoAmericano';
import Beneficios from './components/site/Beneficios';
import ComoFunciona from './components/site/ComoFunciona';
import AntesDepois from './components/site/AntesDepois';
import Arquitetos from './components/site/Arquitetos';
import Duvidas from './components/site/Duvidas';
import ContatoFinal from './components/site/ContatoFinal';
import Rodape from './components/site/Rodape';
import WhatsAppFlutuante from './components/site/WhatsAppFlutuante';
import useReveal from './lib/useReveal';

export default function App() {
  useReveal();
  return (
    <div className="bp">
      <Cabecalho />
      <main>
        <Hero />
        <Numeros />
        <Situacao />
        <Servicos />
        <CoresPlaster />
        <PiscinaPraia />
        <Empresa />
        <MetodoAmericano />
        <Beneficios />
        <ComoFunciona />
        <AntesDepois />
        <Arquitetos />
        <Duvidas />
        <ContatoFinal />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </div>
  );
}
