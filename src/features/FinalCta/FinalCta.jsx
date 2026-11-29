import { ArrowRight, Flower2, Mail } from 'lucide-react';
import Button from '../../components/Button/Button.jsx';
import { appSpecs, links } from '../../data/site.js';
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
        <p>
          Construído para Android em Kotlin e Jetpack Compose com Clean Architecture,
          Room criptografado e foco total no bem-estar feminino.
        </p>

        <ul className="final-specs" aria-label="Especificações do aplicativo">
          {appSpecs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>

        <div className="final-actions">
          <Button href={links.project} target="_blank" variant="light" iconRight={ArrowRight}>
            Ver projeto no GitHub
          </Button>
          <Button href={links.feedbackEmail} variant="ghost-light" iconLeft={Mail}>
            Enviar feedback
          </Button>
        </div>

        <small>
          O Ela+ é uma ferramenta de acompanhamento e organização pessoal; não
          substitui orientação profissional de saúde.
        </small>
      </div>
    </section>
  );
}
