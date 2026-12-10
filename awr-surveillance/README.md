# AWR Community Surveillance Control Room – Angular front end

Front-end only. No backend, database or API. All content is typed mock data; the contact form validates and "sends" in the browser.

## 1. Run it

```bash
npm install
ng serve          # http://localhost:4200
ng build          # production build -> dist/awr-surveillance/browser
```

Needs Node 20+ and Angular CLI (`npm i -g @angular/cli`). The production build downloads and inlines the Google Fonts CSS, so it needs an internet connection.

## 2. Deploy to Vercel

This is a static Angular site. To deploy it:

1. Push the project to a Git provider supported by Vercel and import the repository in the [Vercel dashboard](https://vercel.com/new).
2. If the repository contains this project inside an `awr-surveillance` subfolder, set that as Vercel's **Root Directory**.
3. Use these project settings:
   - **Framework Preset:** Angular
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/awr-surveillance/browser`
4. Deploy. The included `vercel.json` rewrites app routes to `index.html`, so refreshing routes such as `/services` works.

The contact form currently simulates submission in the browser; deploying the site does not send inquiries to an email address or backend.

## 3. Generate the same project from scratch

```bash
ng new awr-surveillance --routing --style=scss --skip-tests
cd awr-surveillance

# models: create the interface files in src/app/core/models (contents are in this zip)

# services
ng g service core/services/surveillance-data
ng g service core/services/contact-submission

# shared presentational components
for c in icon brand-logo navbar footer section-heading icon-tile info-card check-list step-list hero-split cta-banner partner-strip; do
  ng g c shared/components/$c --change-detection=OnPush
done

# smart page containers
ng g c features/home/home-page
ng g c features/services/services-page
ng g c features/contact/contact-page
```

Standalone components are the default in current Angular, so `--standalone` is no longer a flag. Then replace the generated files with the ones in this zip.
No icon library is needed: icons are an inline SVG set in `shared/components/icon`.

## 4. Folder tree

```
src/app
├── app.ts / app.html / app.scss     shell: skip link, navbar, router outlet
├── app.config.ts / app.routes.ts    lazy-loaded routes: /home /services /contact
├── core
│   ├── models                       interfaces only
│   └── services
│       ├── surveillance-data.service.ts     all mock content
│       └── contact-submission.service.ts    validation rules, error copy, simulated send
├── shared/components                presentational, inputs/outputs only
│   └── icon, brand-logo, navbar, footer, cta-banner, hero-split,
│       section-heading, icon-tile, info-card, check-list, step-list, partner-strip
└── features
    ├── home      HomePageComponent
    ├── services  ServicesPageComponent
    └── contact   ContactPageComponent (reactive form)
src/styles.scss                      design tokens (:root) + base styles
public/images                        placeholder artwork
```

## 5. Photos: where they live and how to change them

All photos are in `public/images/photos/` (WebP, already resized). Every page reads its photos from one place:
the `media` object in `src/app/core/services/surveillance-data.service.ts`.

| Photo file | Used on |
|---|---|
| `home-hero.webp` | Home hero (boardroom with the 24/7 screen) |
| `control-room.webp`, `night-shift.webp` | Home, "Inside the control room" |
| `coverage-areas.webp` | Home, Coverage Areas |
| `services-hero.webp` | Services hero |
| `partnership.webp` | Services, Our Partnerships |
| `contact-hero.webp` | Contact hero |

To swap a photo: drop the new file in `public/images/photos/` (ideally WebP or JPG, 1400 to 1600 px wide), then edit its entry in `media`:
`src`, `alt` text, real `width`/`height` in pixels (this stops the page jumping while images load), and an optional `position` (for example `'center 20%'`) to choose which part shows when the photo is cropped.

To add a new photo spot, put `<app-photo-figure [media]="media.yourPhoto" caption="..." />` in a page template and add `yourPhoto` to `SiteMedia` in `core/models/media-item.model.ts`.

Other assets: `public/images/night-city.svg` is the footer banner background placeholder. Partner logos can be added with `logoUrl` in the same data service. The AWR logo is the SVG in `brand-logo.component.html`.

## 6. How responsibilities are split

- **Models** describe data shapes and nothing else.
- **Data service** is the only place content lives. Replace it with an HTTP service later and no template changes.
- **Contact service** owns validators, error wording and the simulated submit state (`idle → submitting → success`).
- **Shared components** receive data through inputs and know nothing about services. The only internal state is the navbar's open/closed menu.
- **Page components** inject services, pass data down and compose sections. Layout and spacing between sections are styled in the page's own `.scss`.
- **Tokens** (colours, spacing, radii, shadows, fonts) are CSS custom properties in `src/styles.scss`.
