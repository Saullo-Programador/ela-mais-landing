import Header from '../components/Header/Header.jsx';
import Footer from '../components/Footer/Footer.jsx';
import Hero from '../features/Hero/Hero.jsx';
import FeatureStrip from '../features/FeatureStrip/FeatureStrip.jsx';
import HowItWorks from '../features/HowItWorks/HowItWorks.jsx';
import CareSection from '../features/CareSection/CareSection.jsx';
import FinalCta from '../features/FinalCta/FinalCta.jsx';
import { features } from '../data/site.js';
import './App.css';

export default function App() {
  return (
    <div className="site-shell" id="inicio">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <FeatureStrip features={features} />
        <HowItWorks />
        <CareSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
