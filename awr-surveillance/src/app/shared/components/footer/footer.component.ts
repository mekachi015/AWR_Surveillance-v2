import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BannerItem } from '../../../core/models/banner-item.model';
import { CtaBannerComponent } from '../cta-banner/cta-banner.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CtaBannerComponent],
  template: `
    <footer>
      <app-cta-banner
        [tagline]="tagline()"
        [look]="variant() === 'statement' ? 'statement' : 'script'"
        [items]="variant() === 'registration' ? items() : []"
      />
      <p class="legal">
        <span class="container">© {{ year }} AWR Community Surveillance Control Room. All rights reserved.</span>
      </p>
    </footer>
  `,
  styles: `
    .legal { padding: 0.9rem 0; background: var(--navy-800); color: #b9c6dd; font-size: 0.8rem; text-align: center; }
  `,
})
export class FooterComponent {
  /** help = script tagline, statement = italic sentence, registration = script tagline + registration items. */
  readonly variant = input<'help' | 'statement' | 'registration'>('help');
  readonly tagline = input('AWR is there to help');
  readonly items = input<readonly BannerItem[]>([]);

  protected readonly year = new Date().getFullYear();
}
