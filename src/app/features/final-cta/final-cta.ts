import { Component, output } from '@angular/core';
import { ButtonComponent } from '../../components/button/button';
import { IconComponent } from '../../components/icon/icon';
import { appSpecs, links } from '../../data/site';

@Component({
  selector: 'app-final-cta',
  imports: [ButtonComponent, IconComponent],
  templateUrl: './final-cta.html',
})
export class FinalCtaComponent {
  protected readonly appSpecs = appSpecs;
  protected readonly links = links;

  readonly feedback = output<void>();
}
