import { Component, input } from '@angular/core';
import type { IconName } from '../icon/icon-data';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'li[app-feature-card]',
  imports: [IconComponent],
  template: `
    <div class="feature-icon" aria-hidden="true">
      <app-icon [name]="icon()" [size]="27" />
    </div>

    <div class="feature-card__content">
      <h3>{{ title() }}</h3>
      <p>{{ text() }}</p>
    </div>
  `,
  host: {
    '[class.feature-card]': 'true',
  },
})
export class FeatureCardComponent {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
