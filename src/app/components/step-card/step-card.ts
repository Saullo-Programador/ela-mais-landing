import { Component, input } from '@angular/core';

@Component({
  selector: 'li[app-step-card]',
  template: `
    <span class="step-card__number" aria-hidden="true">{{ number() }}</span>
    <div>
      <h3>{{ title() }}</h3>
      <p>{{ text() }}</p>
    </div>
  `,
  host: {
    '[class.step-card]': 'true',
  },
})
export class StepCardComponent {
  readonly number = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
