import { Heart } from 'lucide-react';
import Logo from '../Logo/Logo.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo variant="footer" />
        <p>
          Feito com carinho para acompanhar você.
          <Heart size={14} fill="currentColor" aria-hidden="true" />
        </p>
        <span>© {new Date().getFullYear()} Ela+. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
