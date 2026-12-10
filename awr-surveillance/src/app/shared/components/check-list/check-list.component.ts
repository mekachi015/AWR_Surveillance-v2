import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-check-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './check-list.component.html',
  styleUrl: './check-list.component.scss',
})
export class CheckListComponent {
  readonly items = input.required<readonly string[]>();
  /** "dark" = for navy backgrounds: gold discs with navy ticks, white text. */
  readonly tone = input<'light' | 'dark'>('light');
  readonly columns = input<1 | 2>(1);
  readonly size = input<'md' | 'sm'>('md');
}
