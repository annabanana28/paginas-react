import { type JSX } from 'react';
import './Contatos.css';

function Contatos(): JSX.Element {
  return (
    <section className="contatos">
      <div className="contatos-container">
        <h1 className="contatos-titulo">Contatos!</h1>
        <p className="contatos-descricao">
          Explore nossos serviços e descubra como podemos ajudar você.
        </p>
        <button className="Contatos-botao">Saiba Mais</button>
      </div>
    </section>
  );
};

export default Contatos;