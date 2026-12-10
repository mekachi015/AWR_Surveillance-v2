import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../../core/models/icon-name.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-info-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <article class="card">
      <span class="card__badge"><app-icon [name]="icon()" [size]="26" /></span>
      <div class="card__body">
        <h3 class="card__title">{{ title() }}</h3>
        <ng-content />
      </div>
    </article>
  `,
  styles: `
    .card { display: flex; align-items: flex-start; gap: 1.1rem; }
    .card__badge {
      flex: none; display: inline-flex; align-items: center; justify-content: center;
      width: 3.5rem; height: 3.5rem; border-radius: 50%; background: var(--navy-900); color: #fff;
    }
    .card__title { font-size: 1.1rem; font-weight: 800; color: var(--navy-900); }
    .card__body { color: var(--text-800); }
  `,
})
export class InfoCardComponent {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
}
