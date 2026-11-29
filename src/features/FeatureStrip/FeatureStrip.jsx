import FeatureCard from '../../components/FeatureCard/FeatureCard.jsx';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import { cx } from '../../utils/cx';
import './FeatureStrip.css';

export default function FeatureStrip({
  features = [],
  title = 'Funcionalidades',
  subtitle = 'Tudo o que você precisa para acompanhar seu ciclo com mais cuidado.',
  id = 'funcionalidades',
  className = '',
}) {
  return (
    <section className={cx('feature-section', className)} id={id} aria-labelledby="features-title">
      <div className="container">
        <SectionHeading
          id="features-title"
          kicker="FUNCIONALIDADES"
          title={title}
          description={subtitle}
          align="center"
          className="feature-section-header"
        />

        <ul className="feature-strip">
          {features.map((feature, index) => (
            <FeatureCard
              as="li"
              key={feature.title || index}
              {...feature}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
