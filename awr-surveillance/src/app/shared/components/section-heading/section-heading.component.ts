import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="heading" [class.heading--dark]="tone() === 'dark'">
      <h2 class="heading__title" [class.heading__title--sm]="size() === 'sm'">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="heading__subtitle">{{ subtitle() }}</p>
      }
    </div>
  `,
  styles: `
    .heading__title { font-size: clamp(1.8rem, 3.4vw, 2.4rem); font-weight: 800; line-height: 1.15; letter-spacing: -0.01em; color: var(--navy-900); }
    .heading__title--sm { font-size: clamp(1.4rem, 2.6vw, 1.75rem); }
    .heading__subtitle { margin-top: 0.5rem; color: var(--text-600); }
    .heading--dark .heading__title { color: #fff; }
    .heading--dark .heading__subtitle { color: #d5deee; }
  `,
})
export class SectionHeadingComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  /** "dark" = text colours for a navy background. */
  readonly tone = input<'light' | 'dark'>('light');
  readonly size = input<'md' | 'sm'>('md');
}
