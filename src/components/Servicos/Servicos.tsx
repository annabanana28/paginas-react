import { type JSX } from 'react';
import './Servicos.css';

function Servicos(): JSX.Element {
  return (
    <section className="servico">
      <div className="servico-container">
        <h1 className="servico-titulo">Serviços</h1>
        <p className="servico-descricao">
          Explore nossos serviços e descubra como podemos ajudar você.
        </p>
        <button className="Servicos-botao">Saiba Mais</button>
      </div>
    </section>
  );
};

export default Servicos;
