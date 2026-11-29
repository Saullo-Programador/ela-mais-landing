import { cx } from '../../utils/cx';
import './FeatureCard.css';

export default function FeatureCard({
  as: Component = 'article',
  icon: Icon,
  title,
  text,
  className = '',
}) {
  return (
    <Component className={cx('feature-card', className)}>
      {Icon && (
        <div className="feature-icon" aria-hidden="true">
          <Icon size={27} />
        </div>
      )}

      <div className="feature-card__content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </Component>
  );
}
