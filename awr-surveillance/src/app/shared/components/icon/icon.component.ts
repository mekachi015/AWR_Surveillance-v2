import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconName } from '../../../core/models/icon-name.model';

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const SHIELD = 'M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6l8-3z';

const ICONS: Record<IconName, readonly string[]> = {
  shield: [SHIELD],
  'shield-check': [SHIELD, 'M8.5 12l2.5 2.5 4.5-5'],
  eye: ['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z', circle(12, 12, 3)],
  'dome-camera': ['M7 3h10v4H7z', 'M12 7v3', 'M4 10h16a8 6 0 0 1-16 0z', circle(12, 13, 2)],
  'bullet-camera': ['M3 7.5l12-3.5 2 6.5-12 3.5z', 'M17 8l4 1v9', 'M21 18h-4', circle(8, 9.5, 1.4)],
  monitor: ['M3 5h18v11H3z', 'M8 20h8', 'M12 16v4'],
  patrol: [circle(12, 8.5, 3.2), 'M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5', 'M8.5 6.5h7', 'M9.5 4.8h5'],
  tractor: [circle(7, 16, 4), circle(18, 17, 2.5), 'M11 16h4V8h-4.5l-2 4H4v1', 'M15 12h3.2l1.3 2.5'],
  pin: ['M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z', circle(12, 10, 2.5)],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z'],
  message: ['M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'],
  send: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 20-7z'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  close: ['M6 6l12 12M18 6L6 18'],
  users: [circle(9, 8, 3), 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6', circle(17, 9, 2.5), 'M17 14c2.8 0 5 2 5 5'],
  cross: ['M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z'],
  flame: ['M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z'],
  traffic: ['M8 2h8v20H8z', circle(12, 7, 1.5), circle(12, 12, 1.5), circle(12, 17, 1.5)],
  building: ['M3 21h18', 'M5 21V9l7-5 7 5v12', 'M9 21v-6h6v6'],
  star: ['M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9L12 3z'],
};

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      [attr.width]="size()"
      [attr.height]="size()"
    >
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `:host { display: inline-flex; line-height: 0; }`,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(24);
  protected readonly paths = computed(() => ICONS[this.name()]);
}
