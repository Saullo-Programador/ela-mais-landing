import { Component } from '@angular/core';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading';
import { IconComponent } from '../../components/icon/icon';
import { carePoints } from '../../data/site';

@Component({
  selector: 'app-care-section',
  imports: [SectionHeadingComponent, IconComponent],
  templateUrl: './care-section.html',
})
export class CareSectionComponent {
  protected readonly carePoints = carePoints;
}
