import { IconName } from './icon-name.model';

export interface PartnerItem {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName;
  /** Brand colour used for the placeholder icon. */
  readonly accent: string;
  /** Optional real logo, e.g. 'images/partners/saps.png'. Overrides the icon. */
  readonly logoUrl?: string;
}
