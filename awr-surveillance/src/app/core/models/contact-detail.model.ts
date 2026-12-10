import { IconName } from './icon-name.model';

export interface ContactDetail {
  readonly id: string;
  readonly icon: IconName;
  readonly title: string;
  readonly lines: readonly string[];
  /** Makes the first line a link, e.g. 'tel:+27639647922'. */
  readonly href?: string;
}
