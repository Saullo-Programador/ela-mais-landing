import { Component, computed, signal } from '@angular/core';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading';
import { IconComponent } from '../../components/icon/icon';
import { cyclePhases } from '../../data/site';

@Component({
  selector: 'app-phase-explorer',
  imports: [SectionHeadingComponent, IconComponent],
  templateUrl: './phase-explorer.html',
})
export class PhaseExplorerComponent {
  protected readonly cyclePhases = cyclePhases;
  protected readonly selectedId = signal(cyclePhases[0].id);

  protected readonly current = computed(
    () => cyclePhases.find((phase) => phase.id === this.selectedId()) ?? cyclePhases[0],
  );

  protected selectPhase(id: string): void {
    this.selectedId.set(id);
  }

  protected phasePillClass(id: string): string {
    const selected = id === this.current().id ? ' is-selected' : '';
    return `phase-pill phase-pill--${id}${selected}`;
  }
}
