import {
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ButtonComponent } from '../button/button';
import { LogoComponent } from '../logo/logo';
import { IconComponent } from '../icon/icon';
import { SECTION_IDS, navLinks, type SectionId } from '../../data/site';

const ACTIVE_SECTION_OFFSET = 140;

@Component({
  selector: 'app-header',
  imports: [ButtonComponent, LogoComponent, IconComponent],
  templateUrl: './header.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly navRef = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly toggleRef = viewChild<ElementRef<HTMLButtonElement>>('toggle');

  protected readonly navLinks = navLinks;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeSection = signal<SectionId>(SECTION_IDS[0]);

  private frame = 0;

  private readonly onScroll = (): void => {
    if (this.frame) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = 0;
      this.updateActiveSection();
    });
  };

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (!this.menuOpen() || event.key !== 'Escape') return;
    this.menuOpen.set(false);
    this.toggleRef()?.nativeElement.focus();
  };

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (!this.menuOpen()) return;

    const target = event.target as Node | null;
    const nav = this.navRef()?.nativeElement;
    const toggle = this.toggleRef()?.nativeElement;

    if (target && !nav?.contains(target) && !toggle?.contains(target)) {
      this.menuOpen.set(false);
    }
  };

  ngOnInit(): void {
    this.updateActiveSection();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
    this.document.addEventListener('keydown', this.onKeyDown);
    this.document.addEventListener('pointerdown', this.onPointerDown);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    this.document.removeEventListener('keydown', this.onKeyDown);
    this.document.removeEventListener('pointerdown', this.onPointerDown);
    if (this.frame) window.cancelAnimationFrame(this.frame);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  private updateActiveSection(): void {
    let current: SectionId = SECTION_IDS[0];

    for (const id of SECTION_IDS) {
      const element = this.document.getElementById(id);
      if (element && element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
        current = id;
      }
    }

    this.activeSection.set(current);
    this.scrolled.set(window.scrollY > 12);
  }
}
