import { Check, Heart, ShieldCheck } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import { carePoints } from '../../data/site.js';
import './CareSection.css';

export default function CareSection() {
  return (
    <section className="care-section container" id="privacidade" aria-labelledby="care-title">
      <div className="care-art" aria-hidden="true">
        <div className="care-circle">
          <Heart size={76} strokeWidth={1.2} />
          <span>+</span>
        </div>
        <div className="sparkle s1">✦</div>
        <div className="sparkle s2">✧</div>
      </div>

      <div className="care-copy">
        <SectionHeading
          id="care-title"
          kicker="PRIVACIDADE E SEGURANÇA"
          icon={ShieldCheck}
          title="Seus dados são seus. Protegidos de ponta a ponta."
          description="O Ela+ combina banco local criptografado no Android com controles transparentes para você decidir o que guardar, sincronizar ou compartilhar."
        />

        <ul className="care-points">
          {carePoints.map((point) => (
            <li key={point}>
              <Check size={16} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <p className="care-note">
          Esta página é apenas informativa: não utiliza cookies de rastreamento,
          não coleta dados de saúde e não substitui orientação médica.
        </p>
      </div>
    </section>
  );
}
