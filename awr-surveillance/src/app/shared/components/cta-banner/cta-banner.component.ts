import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BannerItem } from '../../../core/models/banner-item.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-cta-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './cta-banner.component.html',
  styleUrl: './cta-banner.component.scss',
})
export class CtaBannerComponent {
  readonly tagline = input.required<string>();
  /** script = handwritten "AWR is there to help"; statement = italic sentence. */
  readonly look = input<'script' | 'statement'>('script');
  readonly items = input<readonly BannerItem[]>([]);
  readonly backgroundUrl = input('images/night-city.svg');
}
