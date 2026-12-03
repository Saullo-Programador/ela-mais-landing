import { Component, input } from '@angular/core';
import type { IconName } from '../icon/icon-data';
import { IconComponent } from '../icon/icon';

export type SectionHeadingAlign = 'left' | 'center';

@Component({
  selector: 'app-section-heading',
  imports: [IconComponent],
  template: `
    <header
      [id]="id()"
      class="section-heading"
      [class.section-heading--center]="align() === 'center'"
    >
      @if (kicker()) {
        <div class="section-kicker">
          @if (icon(); as iconName) {
            <app-icon [name]="iconName" [size]="16" />
          }
          {{ kicker() }}
        </div>
      }
      <h2 class="section-heading__title"><ng-content></ng-content></h2>
      @if (description()) {
        <p class="section-heading__description">{{ description() }}</p>
      }
    </header>
  `,
})
export class SectionHeadingComponent {
  readonly id = input<string | undefined>(undefined);
  readonly kicker = input<string | undefined>(undefined);
  readonly icon = input<IconName | undefined>(undefined);
  readonly description = input<string | undefined>(undefined);
  readonly align = input<SectionHeadingAlign>('left');
}
