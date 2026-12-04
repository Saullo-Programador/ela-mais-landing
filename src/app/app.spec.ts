import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renderiza as seções principais e os dois gatilhos de feedback', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    const headingTexts = Array.from(element.querySelectorAll('h2')).map((heading) =>
      heading.textContent?.trim(),
    );
    const feedbackTriggers = Array.from(element.querySelectorAll('button')).filter((button) =>
      button.textContent?.includes('Enviar feedback'),
    );

    expect(element.querySelector('h1')).toBeTruthy();
    expect(headingTexts).toContain('Funcionalidades');
    expect(element.textContent).toContain('GitHub');
    expect(feedbackTriggers.length).toBeGreaterThanOrEqual(2);

    fixture.destroy();
  });
});
