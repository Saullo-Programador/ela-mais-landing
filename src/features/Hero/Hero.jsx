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
          APP ANDROID DE SAÚDE FEMININA E AUTOCUIDADO
        </div>

        <h1 id="hero-title">
          Conheça seu ciclo.
          <br />
          <span>Cuide de você.</span>
        </h1>

        <p className="hero-description">
          Previsão inteligente baseada no seu histórico, calendário completo das fases,
          checklist diário de autocuidado, lembretes de saúde e dados criptografados
          no seu celular.
        </p>

        <div className="hero-actions">
          <Button
            href="#conheca"
            iconLeft={Smartphone}
            iconRight={ArrowRight}
            variant="primary"
          >
            Conhecer o Ela+
          </Button>

          <Button href="#funcionalidades" variant="outline" iconLeft={Play}>
            Ver funcionalidades
          </Button>
        </div>

        <div className="hero-note">
          <span aria-hidden="true" />
          Interaja com o celular ao lado para navegar pelas 5 abas reais do app.
          <span aria-hidden="true" />
        </div>
      </div>

      <PhoneMockup />
    </section>
  );
}
