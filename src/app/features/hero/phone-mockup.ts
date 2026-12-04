import { Component, computed, signal } from '@angular/core';
import type { IconName } from '../../components/icon/icon-data';
import { IconComponent } from '../../components/icon/icon';

type TabId = 'home' | 'care' | 'cycle' | 'reminders' | 'settings';
type CalendarDayType = 'normal' | 'menstrual' | 'today' | 'fertile';

interface Tab {
  id: TabId;
  label: string;
  icon: IconName;
}

interface CareItem {
  id: number;
  title: string;
  done: boolean;
}

interface CalendarDay {
  day: number;
  type: CalendarDayType;
}

const TABS: Tab[] = [
  { id: 'home', label: 'Início', icon: 'home' },
  { id: 'care', label: 'Cuidados', icon: 'heart' },
  { id: 'cycle', label: 'Ciclo', icon: 'calendarDays' },
  { id: 'reminders', label: 'Lembretes', icon: 'bell' },
  { id: 'settings', label: 'Config', icon: 'settings' },
];

const INITIAL_CARE_ITEMS: CareItem[] = [
  { id: 1, title: 'Exercício leve', done: true },
  { id: 2, title: 'Planejar a semana', done: true },
  { id: 3, title: 'Comer alimentos frescos', done: false },
  { id: 4, title: 'Atividades criativas', done: false },
];

const MINI_CALENDAR_DAYS: CalendarDay[] = [
  { day: 10, type: 'normal' },
  { day: 11, type: 'menstrual' },
  { day: 12, type: 'menstrual' },
  { day: 13, type: 'menstrual' },
  { day: 14, type: 'menstrual' },
  { day: 15, type: 'menstrual' },
  { day: 16, type: 'today' },
  { day: 17, type: 'normal' },
  { day: 18, type: 'normal' },
  { day: 19, type: 'normal' },
  { day: 20, type: 'fertile' },
  { day: 21, type: 'fertile' },
  { day: 22, type: 'fertile' },
  { day: 23, type: 'fertile' },
];

@Component({
  selector: 'app-phone-mockup',
  imports: [IconComponent],
  templateUrl: './phone-mockup.html',
})
export class PhoneMockupComponent {
  protected readonly tabs = TABS;
  protected readonly calendarDays = MINI_CALENDAR_DAYS;

  protected readonly activeTab = signal<TabId>('home');
  protected readonly careItems = signal<CareItem[]>(INITIAL_CARE_ITEMS);
  protected readonly darkPreview = signal(false);

  protected readonly completedCare = computed(
    () => this.careItems().filter((item) => item.done).length,
  );

  protected readonly careProgress = computed(() =>
    Math.round((this.completedCare() / this.careItems().length) * 100),
  );

  protected readonly progressClass = computed(
    () => `care-progress-fill care-progress-fill--${this.careProgress()}`,
  );

  protected selectTab(id: TabId): void {
    this.activeTab.set(id);
  }

  protected toggleCareItem(id: number): void {
    this.careItems.update((items) =>
      items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }

  protected toggleDarkPreview(): void {
    this.darkPreview.update((dark) => !dark);
  }
}
