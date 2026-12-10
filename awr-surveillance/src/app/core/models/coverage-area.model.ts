export interface CoverageArea {
  readonly id: string;
  readonly name: string;
  /** Which display column the area belongs to (reference layout has two). */
  readonly column: 1 | 2;
}
