import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-hero-split',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandLogoComponent],
  templateUrl: './hero-split.component.html',
  styleUrl: './hero-split.component.scss',
})
export class HeroSplitComponent {
  readonly heading = input.required<string>();
  /** Gold line under the heading. */
  readonly highlight = input('');
  readonly highlightItalic = input(false);
  readonly description = input('');
  /** Gold pill, e.g. "A New Company – A Strong Community Partner". */
  readonly badge = input('');
  /** Short gold underline bar (used on the Services hero). */
  readonly accentBar = input(false);

  readonly imageUrl = input.required<string>();
  readonly imageAlt = input('');
  readonly imageWidth = input<number | null>(null);
  readonly imageHeight = input<number | null>(null);
  /** CSS object-position used when the photo is cropped. */
  readonly imagePosition = input('center');
  readonly size = input<'tall' | 'compact'>('tall');

  /** Optional "screen" sign overlaid on the photo, e.g. "AWR – Keeping Randfontein Safe, 24/7". */
  readonly signText = input('');
  /** Overlay the AWR logo on the photo (Services hero). */
  readonly showLogo = input(false);
}
