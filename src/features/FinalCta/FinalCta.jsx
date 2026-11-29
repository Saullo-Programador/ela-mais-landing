import { ArrowRight, Flower2 } from 'lucide-react';
import Button from '../../components/Button/Button.jsx';
import { links } from '../../data/site.js';
import './FinalCta.css';

export default function FinalCta() {
  return (
    <section className="final-cta" id="conheca" aria-labelledby="final-title">
      <div className="container final-inner">
        <div className="final-flower" aria-hidden="true">
          <Flower2 size={38} />
        </div>

        <h2 id="final-title">
          Seu ciclo. Seu tempo. <span>Seu cuidado.</span>
        </h2>
        <p>Conheça o Ela+ e dê mais espaço ao autocuidado na sua rotina.</p>

        <Button href={links.project} target="_blank" variant="light" iconRight={ArrowRight}>
          Conheça o projeto
        </Button>

        <small>
          O Ela+ é uma ferramenta de acompanhamento e informação, não substitui
          orientação profissional de saúde.
        </small>
      </div>
    </section>
  );
}
