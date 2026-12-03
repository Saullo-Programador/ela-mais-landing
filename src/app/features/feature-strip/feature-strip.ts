import { Component } from '@angular/core';
import { FeatureCardComponent } from '../../components/feature-card/feature-card';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading';
import { features } from '../../data/site';

@Component({
  selector: 'app-feature-strip',
  imports: [FeatureCardComponent, SectionHeadingComponent],
  templateUrl: './feature-strip.html',
})
export class FeatureStripComponent {
  protected readonly features = features;
}
