import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-brand-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.scss',
})
export class BrandLogoComponent {
  /** inline = shield beside text, stacked = shield above text, mark = shield only */
  readonly variant = input<'inline' | 'stacked' | 'mark'>('inline');
  /** Use "light" when the logo sits on a dark background. */
  readonly tone = input<'dark' | 'light'>('dark');
  /** Shield height in px. */
  readonly size = input(56);

  protected readonly uid = `awr-logo-${nextId++}`;
  protected readonly width = computed(() => Math.round(this.size() * 0.84));
}
