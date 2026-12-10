import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MediaItem } from '../../../core/models/media-item.model';

@Component({
  selector: 'app-photo-figure',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="figure" [style.aspect-ratio]="ratio() || null" [style.min-height]="minHeight() || null">
      <img
        [src]="media().src"
        [alt]="media().alt"
        [attr.width]="media().width"
        [attr.height]="media().height"
        [style.object-position]="media().position || 'center'"
        loading="lazy"
        decoding="async"
      />
      @if (caption()) {
        <figcaption>{{ caption() }}</figcaption>
      }
    </figure>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .figure { position: relative; height: 100%; overflow: hidden; border-radius: var(--radius-lg); background: var(--navy-900); box-shadow: var(--shadow-md); }
    img { width: 100%; height: 100%; object-fit: cover; }
    figcaption {
      position: absolute; inset: auto 0 0 0; padding: 2.5rem 1.1rem 0.9rem;
      background: linear-gradient(180deg, transparent, rgba(10, 31, 68, 0.9));
      color: #fff; font-size: 0.92rem; font-weight: 700; line-height: 1.35;
    }

    @media (max-width: 600px) {
      figcaption { display: none; }
    }
  `,
})
export class PhotoFigureComponent {
  readonly media = input.required<MediaItem>();
  readonly caption = input('');
  /** CSS aspect-ratio such as '3 / 2'. Leave empty to fill the parent's height. */
  readonly ratio = input('');
  readonly minHeight = input('');
}
