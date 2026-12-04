import { Component, input } from '@angular/core';

export type LogoVariant = 'header' | 'footer';

@Component({
  selector: 'app-logo',
  template: `
    <a
      class="brand"
      [class.brand--footer]="variant() === 'footer'"
      href="#inicio"
      [attr.aria-label]="label()"
    >
      <span class="brand__mark">
        <img
          src="assets/logo-ela-mais.png"
          alt=""
          width="44"
          height="44"
          decoding="async"
        />
      </span>
      <span aria-hidden="true">
        Ela<span class="brand__plus">+</span>
      </span>
    </a>
  `,
})
export class LogoComponent {
  readonly variant = input<LogoVariant>('header');
  readonly label = input('Ela+ — voltar ao início');
}
