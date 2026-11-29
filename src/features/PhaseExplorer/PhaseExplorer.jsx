import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import { cyclePhases } from '../../data/site.js';
import './PhaseExplorer.css';

export default function PhaseExplorer() {
  const [selectedId, setSelectedId] = useState(cyclePhases[0].id);
  const current = cyclePhases.find((p) => p.id === selectedId) ?? cyclePhases[0];

  return (
    <section className="phases-section" id="fases" aria-labelledby="phases-title">
      <div className="container">
        <SectionHeading
          id="phases-title"
          kicker="5 ETAPAS NO APP"
          icon={Sparkles}
          align="center"
          title={
            <>
              Cada fase tem seu ritmo.
              <br />
              <span>E seus cuidados.</span>
            </>
          }
          description="O Ela+ identifica automaticamente em que momento do ciclo você está e sugere ações práticas para o seu dia."
          className="phases-header"
        />

        <div className="phase-pills" role="tablist" aria-label="Fases do ciclo no Ela+">
          {cyclePhases.map((phase) => {
            const isSelected = phase.id === current.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`phase-pill ${isSelected ? 'is-selected' : ''}`}
                style={{
                  '--phase-color': phase.color,
                  '--phase-soft': phase.softBg,
                }}
                onClick={() => setSelectedId(phase.id)}
              >
                <span className="phase-pill-dot" aria-hidden="true" />
                {phase.name}
              </button>
            );
          })}
        </div>

        <article
          className="phase-detail-card"
          style={{
            '--phase-color': current.color,
            '--phase-soft': current.softBg,
          }}
        >
          <div className="phase-detail-info">
            <span className="phase-detail-badge">{current.badge}</span>
            <h3>Fase {current.name}</h3>
            <p>{current.summary}</p>
          </div>

          <div className="phase-detail-actions">
            <h4>Sugestões de autocuidado no app</h4>
            <ul>
              {current.actions.map((action) => (
                <li key={action}>
                  <span className="phase-action-check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
