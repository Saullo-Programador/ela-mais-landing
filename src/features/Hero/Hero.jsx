import { ArrowRight, Heart, Play, Smartphone } from 'lucide-react';
import Button from '../../components/Button/Button.jsx';
import PhoneMockup from './PhoneMockup.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow">
          <Heart size={16} aria-hidden="true" />
          CUIDADO QUE ACOMPANHA VOCÊ
        </div>

        <h1 id="hero-title">
          Conheça seu ciclo.
          <br />
          <span>Cuide de você.</span>
        </h1>

        <p className="hero-description">
          Acompanhe as fases do seu ciclo menstrual, receba lembretes e descubra
          formas de cuidar do seu bem-estar em cada fase.
        </p>

        <div className="hero-actions">
          <Button
            href="#conheca"
            iconLeft={Smartphone}
            iconRight={ArrowRight}
            variant="primary"
          >
            Descubra o Ela+
          </Button>

          <Button href="#funcionalidades" variant="outline" iconLeft={Play}>
            Ver funcionalidades
          </Button>
        </div>

        <div className="hero-note">
          <span aria-hidden="true" />
          Seu ciclo, no seu ritmo. Mais informação, mais cuidado.
          <span aria-hidden="true" />
        </div>
      </div>

      <PhoneMockup />
    </section>
  );
}
