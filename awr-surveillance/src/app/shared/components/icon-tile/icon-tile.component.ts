import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../../core/models/icon-name.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-icon-tile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './icon-tile.component.html',
  styleUrl: './icon-tile.component.scss',
})
export class IconTileComponent {
  readonly label = input.required<string>();
  readonly icon = input.required<IconName>();
  /** Shows a number-plate badge instead of the icon. */
  readonly plateText = input<string | null>(null);
}
