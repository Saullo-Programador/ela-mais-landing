import { Heart } from 'lucide-react';
import Logo from '../Logo/Logo.jsx';
import { links } from '../../data/site.js';
import './Footer.css';

export default function Footer({ onFeedback }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo variant="footer" />
        <p>
          Feito com carinho para acompanhar você.
          <Heart size={14} fill="currentColor" aria-hidden="true" />
        </p>
        <div className="footer-meta">
          <a href={links.project} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span aria-hidden="true">•</span>
          <button type="button" onClick={onFeedback}>
            Enviar feedback
          </button>
          <span aria-hidden="true">•</span>
          <span>© {new Date().getFullYear()} Ela+</span>
        </div>
      </div>
    </footer>
  );
}
