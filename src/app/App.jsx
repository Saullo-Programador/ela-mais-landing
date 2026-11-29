import { useState } from 'react';
import Header from '../components/Header/Header.jsx';
import Footer from '../components/Footer/Footer.jsx';
import FeedbackDialog from '../components/FeedbackDialog/FeedbackDialog.jsx';
import Hero from '../features/Hero/Hero.jsx';
import FeatureStrip from '../features/FeatureStrip/FeatureStrip.jsx';
import PhaseExplorer from '../features/PhaseExplorer/PhaseExplorer.jsx';
import HowItWorks from '../features/HowItWorks/HowItWorks.jsx';
import CareSection from '../features/CareSection/CareSection.jsx';
import FaqSection from '../features/FaqSection/FaqSection.jsx';
import FinalCta from '../features/FinalCta/FinalCta.jsx';
import { features } from '../data/site.js';
import './App.css';

export default function App() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const openFeedback = () => setFeedbackOpen(true);
  const closeFeedback = () => setFeedbackOpen(false);

  return (
    <div className="site-shell" id="inicio">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <FeatureStrip features={features} />
        <PhaseExplorer />
        <HowItWorks />
        <CareSection />
        <FaqSection />
        <FinalCta onFeedback={openFeedback} />
      </main>

      <Footer onFeedback={openFeedback} />

      <FeedbackDialog open={feedbackOpen} onClose={closeFeedback} />
    </div>
  );
}
