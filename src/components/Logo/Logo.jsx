import { cx } from '../../utils/cx';
import logoMark from '../../assets/logo-ela-mais.png';
import './Logo.css';

export default function Logo({
  variant = 'header',
  className = '',
  label = 'Ela+ — voltar ao início',
}) {
  return (
    <a className={cx('brand', `brand--${variant}`, className)} href="#inicio" aria-label={label}>
      <span className="brand__mark">
        <img src={logoMark} alt="" width="44" height="44" decoding="async" />
      </span>
      <span aria-hidden="true">
        Ela<span className="brand__plus">+</span>
      </span>
    </a>
  );
}
