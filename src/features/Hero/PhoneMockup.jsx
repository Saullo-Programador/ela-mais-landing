import { ArrowRight, CalendarDays, Heart } from 'lucide-react';
import logoMark from '../../assets/logo-ela-mais.png';
import './PhoneMockup.css';

export default function PhoneMockup() {
  return (
    <div
      className="phone-scene"
      role="img"
      aria-label="Prévia ilustrativa do aplicativo Ela+: ciclo no dia 12, fase folicular, previsão da próxima menstruação e lembrete de autocuidado."
    >
      <div className="glow-orb" aria-hidden="true" />

      <div className="phone">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span>● ● ▰</span>
        </div>
        <div className="phone-header">
          <span className="mini-logo">
            <span className="brand-mark-phone">
              <img src={logoMark} alt="" width="30" height="30" />
            </span>
            Ela+
          </span>
          <span className="settings-dot" aria-hidden="true">
            ⚙
          </span>
        </div>
        <div className="hello">Olá, Ana 🌸</div>
        <div className="cycle-card">
          <div>
            <small>Seu ciclo hoje</small>
            <strong>Dia 12</strong>
            <em>Fase folicular</em>
          </div>
          <div className="cycle-ring">
            <CalendarDays size={25} />
          </div>
        </div>
        <div className="phase-track">
          <div className="phase-line" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="phase-labels">
            <span>Menstrual</span>
            <span>Folicular</span>
            <span>Ovulatória</span>
            <span>Lútea</span>
          </div>
        </div>
        <div className="tip-card">
          <span className="tip-icon" aria-hidden="true">
            ✦
          </span>
          <div>
            <b>Dica de hoje</b>
            <p>Reserve um momento para você.</p>
          </div>
          <ArrowRight size={17} aria-hidden="true" />
        </div>
        <div className="phone-tabs">
          <span>
            ⌂<small>Início</small>
          </span>
          <span>
            ▥<small>Histórico</small>
          </span>
          <span>
            ♧<small>Lembretes</small>
          </span>
          <span>
            ♡<small>Cuidados</small>
          </span>
        </div>
      </div>

      <div className="floating-card prediction">
        <span className="float-icon" aria-hidden="true">
          <CalendarDays size={24} />
        </span>
        <div>
          <small>Próxima menstruação</small>
          <b>em 16 dias</b>
        </div>
      </div>

      <div className="floating-card reminder">
        <span className="lotus" aria-hidden="true">
          ❀
        </span>
        <b>Dica de hoje</b>
        <p>Respeite seu ritmo e cuide de você.</p>
        <Heart size={20} aria-hidden="true" />
      </div>

      <div className="leaf leaf-one" aria-hidden="true">
        ❧
      </div>
      <div className="leaf leaf-two" aria-hidden="true">
        ❧
      </div>
    </div>
  );
}
