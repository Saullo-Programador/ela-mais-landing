import { Sparkles } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import StepCard from '../../components/StepCard/StepCard.jsx';
import { steps } from '../../data/site.js';
import './HowItWorks.css';

export default function HowItWorks() {
  return (
    <section className="intro-section" id="como-funciona" aria-labelledby="how-title">
      <div className="container intro-inner">
        <SectionHeading
          id="how-title"
          kicker="UM MOMENTO PARA VOCÊ"
          icon={Sparkles}
          align="center"
          title={
            <>
              Um jeito mais leve de
              <br />
              <span>entender seu corpo.</span>
            </>
          }
          description="Informação e cuidado para acompanhar cada fase, com mais consciência e tranquilidade."
        />

        <ol className="steps">
          {steps.map((step) => (
            <StepCard key={step.number} {...step} />
          ))}
        </ol>
      </div>
    </section>
  );
}
