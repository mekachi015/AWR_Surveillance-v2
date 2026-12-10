import { IconName } from './icon-name.model';

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly icon: IconName;
  /** When set, the tile shows a number-plate badge instead of an icon. */
  readonly plateText?: string;
}
