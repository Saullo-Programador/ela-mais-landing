import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import { faqs } from '../../data/site.js';
import './FaqSection.css';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section" id="duvidas" aria-labelledby="faq-title">
      <div className="container faq-inner">
        <SectionHeading
          id="faq-title"
          kicker="PERGUNTAS FREQUENTES"
          icon={HelpCircle}
          align="center"
          title="Dúvidas sobre o Ela+"
          description="Veja os principais detalhes de funcionamento, privacidade e recursos do aplicativo Android."
          className="faq-header"
        />

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const btnId = `faq-btn-${index}`;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={19} className="faq-chevron" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="faq-panel"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
