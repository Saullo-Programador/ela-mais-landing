import { Component, signal } from '@angular/core';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading';
import { IconComponent } from '../../components/icon/icon';
import { faqs } from '../../data/site';

@Component({
  selector: 'app-faq-section',
  imports: [SectionHeadingComponent, IconComponent],
  templateUrl: './faq-section.html',
})
export class FaqSectionComponent {
  protected readonly faqs = faqs;
  protected readonly openIndex = signal(0);

  protected toggle(index: number): void {
    this.openIndex.update((open) => (open === index ? -1 : index));
  }
}
