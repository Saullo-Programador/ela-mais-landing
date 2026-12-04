import { Component } from '@angular/core';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading';
import { StepCardComponent } from '../../components/step-card/step-card';
import { steps } from '../../data/site';

@Component({
  selector: 'app-how-it-works',
  imports: [SectionHeadingComponent, StepCardComponent],
  templateUrl: './how-it-works.html',
})
export class HowItWorksComponent {
  protected readonly steps = steps;
}
