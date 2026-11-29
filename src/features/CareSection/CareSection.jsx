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
          kicker="CUIDADO E CONFIANÇA"
          icon={ShieldCheck}
          title="Seu bem-estar merece atenção."
          description="O Ela+ foi pensado para apoiar você no acompanhamento do ciclo e na organização da rotina de autocuidado."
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
          Esta página é informativa: não coleta dados de saúde nem substitui
          orientação profissional.
        </p>
      </div>
    </section>
  );
}
