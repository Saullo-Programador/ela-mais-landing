import { useState } from 'react';
import {
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Heart,
  Home,
  Lightbulb,
  Moon,
  Settings,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import logoMark from '../../assets/logo-ela-mais.png';
import './PhoneMockup.css';

const TABS = [
  { id: 'home', label: 'Início', icon: Home },
  { id: 'care', label: 'Cuidados', icon: Heart },
  { id: 'cycle', label: 'Ciclo', icon: CalendarDays },
  { id: 'reminders', label: 'Lembretes', icon: Bell },
  { id: 'settings', label: 'Config', icon: Settings },
];

const INITIAL_CARE_ITEMS = [
  { id: 1, title: 'Exercício leve', done: true },
  { id: 2, title: 'Planejar a semana', done: true },
  { id: 3, title: 'Comer alimentos frescos', done: false },
  { id: 4, title: 'Atividades criativas', done: false },
];

const MINI_CALENDAR_DAYS = [
  { day: 10, type: 'normal' },
  { day: 11, type: 'menstrual' },
  { day: 12, type: 'menstrual' },
  { day: 13, type: 'menstrual' },
  { day: 14, type: 'menstrual' },
  { day: 15, type: 'menstrual' },
  { day: 16, type: 'today' },
  { day: 17, type: 'normal' },
  { day: 18, type: 'normal' },
  { day: 19, type: 'normal' },
  { day: 20, type: 'fertile' },
  { day: 21, type: 'fertile' },
  { day: 22, type: 'fertile' },
  { day: 23, type: 'fertile' },
];

export default function PhoneMockup() {
  const [activeTab, setActiveTab] = useState('home');
  const [careItems, setCareItems] = useState(INITIAL_CARE_ITEMS);
  const [darkPreview, setDarkPreview] = useState(false);

  const completedCare = careItems.filter((item) => item.done).length;
  const careProgress = Math.round((completedCare / careItems.length) * 100);

  const toggleCareItem = (id) => {
    setCareItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  return (
    <div className="phone-scene">
      <div className="glow-orb" aria-hidden="true" />

      <div
        className={`phone ${darkPreview ? 'phone--dark' : ''}`}
        role="region"
        aria-label="Prévia interativa do aplicativo Ela+ com as 5 abas principais"
      >
        <div className="phone-notch" aria-hidden="true" />

        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span>5G • 94%</span>
        </div>

        <div className="phone-header">
          <span className="mini-logo">
            <span className="brand-mark-phone">
              <img src={logoMark} alt="" width="28" height="28" />
            </span>
            Ela+
          </span>
          <button
            type="button"
            className="settings-dot"
            aria-label="Abrir aba de configurações no mockup"
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="phone-screen">
          {activeTab === 'home' && (
            <>
              <div className="hello-block">
                <div className="hello">Painel 👋</div>
                <p className="hello-sub">Cuide de você em todas as fases!</p>
              </div>

              <div className="next-period-card">
                <div>
                  <small>Seu próximo período</small>
                  <strong>em 16 dias</strong>
                  <span>Prev. 14/12</span>
                </div>
                <button
                  type="button"
                  className="mini-cal-btn"
                  onClick={() => setActiveTab('cycle')}
                >
                  <CalendarDays size={15} aria-hidden="true" />
                  <small>Calendário</small>
                </button>
              </div>

              <div className="cycle-card">
                <div className="cycle-ring" aria-hidden="true">
                  <div className="cycle-ring-inner">
                    <small>Dia</small>
                    <strong>12</strong>
                    <span>de 28</span>
                  </div>
                </div>

                <div className="cycle-card-meta">
                  <small>Seu ciclo atual</small>
                  <em>Fase Folicular</em>
                  <p>Faltam 2 dias para o período fértil</p>
                </div>
              </div>

              <div className="phase-track">
                <div className="phase-line" aria-hidden="true">
                  <i className="done" />
                  <i className="active" />
                  <i />
                  <i />
                </div>
                <div className="phase-labels">
                  <span>Menstrual</span>
                  <span className="is-active">Folicular</span>
                  <span>Ovulatória</span>
                  <span>Lútea</span>
                </div>
              </div>

              <button
                type="button"
                className="tip-card"
                onClick={() => setActiveTab('care')}
              >
                <span className="tip-icon" aria-hidden="true">
                  <Lightbulb size={14} />
                </span>
                <div>
                  <b>Dica de hoje</b>
                  <p>Aproveite a energia renovada com exercícios leves.</p>
                </div>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </>
          )}

          {activeTab === 'care' && (
            <>
              <div className="hello-block">
                <div className="hello">Cuidados</div>
                <p className="hello-sub">Rotina personalizada para sua fase</p>
              </div>

              <div className="care-hero-mini">
                <span className="care-phase-pill">🌱 Fase Atual</span>
                <strong>Folicular 🌱</strong>
                <div className="care-progress-row">
                  <div className="care-progress-track">
                    <div
                      className="care-progress-fill"
                      style={{ width: `${careProgress}%` }}
                    />
                  </div>
                  <span>
                    {completedCare}/{careItems.length}
                  </span>
                </div>
              </div>

              <ul className="care-checklist">
                {careItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`care-check-item ${item.done ? 'is-done' : ''}`}
                      onClick={() => toggleCareItem(item.id)}
                    >
                      <span className="care-check-box" aria-hidden="true">
                        {item.done && <Check size={10} strokeWidth={3} />}
                      </span>
                      <span>{item.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {activeTab === 'cycle' && (
            <>
              <div className="hello-block">
                <div className="hello">Calendário &amp; Ciclo</div>
                <p className="hello-sub">Modo Avançado • Histórico de 6 ciclos</p>
              </div>

              <div className="mini-calendar-card">
                <div className="mini-calendar-head">
                  <strong>Novembro 2026</strong>
                  <span>28 dias</span>
                </div>
                <div className="mini-calendar-weekdays" aria-hidden="true">
                  <span>D</span>
                  <span>S</span>
                  <span>T</span>
                  <span>Q</span>
                  <span>Q</span>
                  <span>S</span>
                  <span>S</span>
                </div>
                <div className="mini-calendar-grid">
                  {MINI_CALENDAR_DAYS.map((d) => (
                    <span key={d.day} className={`cal-day cal-day--${d.type}`}>
                      {d.day}
                    </span>
                  ))}
                </div>
                <div className="mini-legend">
                  <span>
                    <i className="dot menstrual" /> Menstruação
                  </span>
                  <span>
                    <i className="dot fertile" /> Fértil
                  </span>
                  <span>
                    <i className="dot tpm" /> TPM
                  </span>
                </div>
              </div>

              <div className="mini-history-pill">
                <Sparkles size={14} aria-hidden="true" />
                <span>Média calculada automaticamente pelo histórico</span>
              </div>
            </>
          )}

          {activeTab === 'reminders' && (
            <>
              <div className="hello-block">
                <div className="hello">Lembretes</div>
                <p className="hello-sub">Saúde e datas especiais</p>
              </div>

              <div className="mini-chips" aria-hidden="true">
                <span className="is-selected">Todos</span>
                <span>Lembretes</span>
                <span>Datas Especiais</span>
              </div>

              <div className="mini-reminder-list">
                <div className="mini-reminder-card">
                  <span className="rem-badge rem-badge--med">Medicação</span>
                  <strong>Ácido fólico / Vitamina</strong>
                  <small>Diário • 08:00</small>
                </div>
                <div className="mini-reminder-card">
                  <span className="rem-badge rem-badge--exam">Consulta</span>
                  <strong>Check-up ginecológico</strong>
                  <small>Alerta 3d e 1d antes</small>
                </div>
                <div className="mini-reminder-card">
                  <span className="rem-badge rem-badge--date">Anual</span>
                  <strong>Aniversário de namoro</strong>
                  <small>Data especial recorrente</small>
                </div>
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <div className="hello-block">
                <div className="hello">Configurações</div>
                <p className="hello-sub">Personalize sua experiência no Ela+</p>
              </div>

              <div className="mini-settings-list">
                <div className="mini-setting-row">
                  <div>
                    <strong>Notificações</strong>
                    <small>1ª notificação às 08:00</small>
                  </div>
                  <span className="mini-pill-on">Ativo</span>
                </div>

                <button
                  type="button"
                  className="mini-setting-row mini-setting-btn"
                  onClick={() => setDarkPreview((prev) => !prev)}
                >
                  <div>
                    <strong>Tema escuro</strong>
                    <small>Toque para testar no mockup</small>
                  </div>
                  <span className={`mini-switch ${darkPreview ? 'is-on' : ''}`}>
                    <Moon size={11} aria-hidden="true" />
                  </span>
                </button>

                <div className="mini-setting-row">
                  <div>
                    <strong>Compartilhamento do Casal</strong>
                    <small>Dados, notas e métricas</small>
                  </div>
                  <ChevronRight size={14} aria-hidden="true" />
                </div>

                <div className="mini-setting-row">
                  <div>
                    <strong>Privacidade SQLCipher</strong>
                    <small>Banco local criptografado</small>
                  </div>
                  <ShieldCheck size={15} className="shield-ok" aria-hidden="true" />
                </div>
              </div>
            </>
          )}
        </div>

        <nav className="phone-tabs" aria-label="Navegação do aplicativo no mockup">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`phone-tab ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={15} aria-hidden="true" />
                <small>{tab.label}</small>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="floating-card prediction">
        <span className="float-icon" aria-hidden="true">
          <CalendarDays size={22} />
        </span>
        <div>
          <small>Alertas antecipados</small>
          <b>3 dias, 1 dia e no dia</b>
        </div>
      </div>

      <div className="floating-card reminder">
        <span className="lotus" aria-hidden="true">
          ❀
        </span>
        <b>Explore o app acima</b>
        <p>Clique nas 5 abas para ver Início, Cuidados, Ciclo, Lembretes e Config.</p>
        <Heart size={18} aria-hidden="true" />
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
