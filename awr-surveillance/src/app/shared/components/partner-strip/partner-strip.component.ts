import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PartnerItem } from '../../../core/models/partner-item.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-partner-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './partner-strip.component.html',
  styleUrl: './partner-strip.component.scss',
})
export class PartnerStripComponent {
  readonly partners = input.required<readonly PartnerItem[]>();
}
