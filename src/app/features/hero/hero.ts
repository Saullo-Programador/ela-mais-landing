import { Component } from '@angular/core';
import { ButtonComponent } from '../../components/button/button';
import { IconComponent } from '../../components/icon/icon';
import { PhoneMockupComponent } from './phone-mockup';

@Component({
  selector: 'app-hero',
  imports: [ButtonComponent, IconComponent, PhoneMockupComponent],
  templateUrl: './hero.html',
})
export class HeroComponent {}
