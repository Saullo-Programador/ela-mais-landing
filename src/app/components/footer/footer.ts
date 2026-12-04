import { Component, output } from '@angular/core';
import { LogoComponent } from '../logo/logo';
import { IconComponent } from '../icon/icon';
import { links } from '../../data/site';

@Component({
  selector: 'app-footer',
  imports: [LogoComponent, IconComponent],
  templateUrl: './footer.html',
})
export class FooterComponent {
  protected readonly links = links;
  protected readonly year = new Date().getFullYear();

  readonly feedback = output<void>();
}
