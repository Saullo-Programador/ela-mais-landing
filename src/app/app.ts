import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { FeedbackDialogComponent } from './components/feedback-dialog/feedback-dialog';
import { HeroComponent } from './features/hero/hero';
import { FeatureStripComponent } from './features/feature-strip/feature-strip';
import { PhaseExplorerComponent } from './features/phase-explorer/phase-explorer';
import { HowItWorksComponent } from './features/how-it-works/how-it-works';
import { CareSectionComponent } from './features/care-section/care-section';
import { FaqSectionComponent } from './features/faq-section/faq-section';
import { FinalCtaComponent } from './features/final-cta/final-cta';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    FooterComponent,
    FeedbackDialogComponent,
    HeroComponent,
    FeatureStripComponent,
    PhaseExplorerComponent,
    HowItWorksComponent,
    CareSectionComponent,
    FaqSectionComponent,
    FinalCtaComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  protected readonly feedbackOpen = signal(false);

  protected openFeedback(): void {
    this.feedbackOpen.set(true);
  }

  protected closeFeedback(): void {
    this.feedbackOpen.set(false);
  }
}
