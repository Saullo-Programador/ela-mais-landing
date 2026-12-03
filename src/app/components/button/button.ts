import { Component, computed, input } from '@angular/core';
import type { IconName } from '../icon/icon-data';
import { IconComponent } from '../icon/icon';

export type ButtonVariant = 'primary' | 'outline' | 'light' | 'ghost-light';
export type ButtonSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'a[app-button], button[app-button]',
  imports: [IconComponent],
  template: `
    @if (loading()) {
      <span class="btn__label">Carregando...</span>
    } @else {
      @if (iconLeft(); as icon) {
        <app-icon [name]="icon" [size]="18" />
      }
      <span class="btn__label"><ng-content></ng-content></span>
      @if (iconRight(); as icon) {
        <app-icon [name]="icon" [size]="18" />
      }
    }
  `,
  host: {
    '[class.btn]': 'true',
    '[class.btn--primary]': 'variant() === "primary"',
    '[class.btn--outline]': 'variant() === "outline"',
    '[class.btn--light]': 'variant() === "light"',
    '[class.btn--ghost-light]': 'variant() === "ghost-light"',
    '[class.btn--small]': 'size() === "small"',
    '[class.btn--medium]': 'size() === "medium"',
    '[class.btn--large]': 'size() === "large"',
    '[class.btn--full]': 'fullWidth()',
    '[attr.type]': 'type()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
  },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('medium');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly iconLeft = input<IconName | undefined>(undefined);
  readonly iconRight = input<IconName | undefined>(undefined);
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly fullWidth = input(false);

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
}
