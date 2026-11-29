import { cx } from '../../utils/cx';
import './SectionHeading.css';

export default function SectionHeading({
  kicker,
  icon: Icon,
  title,
  description,
  align = 'left',
  as: Title = 'h2',
  id,
  className = '',
}) {
  return (
    <header
      id={id}
      className={cx('section-heading', `section-heading--${align}`, className)}
    >
      {kicker && (
        <div className="section-kicker">
          {Icon && <Icon size={16} aria-hidden="true" />}
          {kicker}
        </div>
      )}
      <Title className="section-heading__title">{title}</Title>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  );
}
