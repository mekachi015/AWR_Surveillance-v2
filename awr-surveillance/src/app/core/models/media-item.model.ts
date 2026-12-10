export interface MediaItem {
  /** Path under public/, e.g. 'images/photos/home-hero.webp'. */
  readonly src: string;
  readonly alt: string;
  /** Intrinsic pixel size. Lets the browser reserve space so the page never jumps while loading. */
  readonly width: number;
  readonly height: number;
  /** CSS object-position when the photo is cropped, e.g. 'center 15%'. */
  readonly position?: string;
}

/** Every photo the site uses. To swap a photo, change one entry in SurveillanceDataService. */
export interface SiteMedia {
  readonly homeHero: MediaItem;
  readonly servicesHero: MediaItem;
  readonly contactHero: MediaItem;
  readonly controlRoom: MediaItem;
  readonly nightShift: MediaItem;
  readonly coverage: MediaItem;
  readonly partnership: MediaItem;
}
