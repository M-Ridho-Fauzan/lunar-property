# Lunar Property design foundation

## Visual direction from the source

Dark Luxury Editorial is approved. The two images on page 1 of requirement.pdf show a classical wordmark with a crescent and fine horizontal strokes, and a separate skyline against a cratered moon. The dark and light screenshots on pp. 3–4 pair a left-aligned serif headline with a moon on the right. The light reference changes the navigation surface while retaining a dark hero. Use these as compositional references. Obtain original logos, an approved inverse and rights before publishing.

Lead with real property photography, a precise unit name and one clear inquiry action. Keep champagne accents scarce. Use a four-point star, crescent or fine divider where it serves the identity. Reserve the dripping detail for the approved mark. Placeholder moon art and sample unit photographs carry no property evidence.

## Source palette and semantic roles

| Role | Dark default | Light |
|---|---|---|
| Canvas | #0A0A0B | #F5F5F2 |
| Surface / hover | #141416 / #1C1C1F | #FFFFFF / #ECECE8 |
| Decorative divider | #2A2A2E | #DADAD4 |
| Text / subdued | #F5F5F2 / #9A9AA0 | #0A0A0B / #5E5E64 |
| Brand accent / hover | #D9B97A / #E8CC94 | #A8843F / #8C6D30 |
| Success | #4FA37A | #2E7D59 |
| Warning / error / info | #D99A3D / #D9534F / #6E9BD1 | Same source swatches, pair with readable text |

The semantic CSS variables in `app/globals.css` preserve the source swatches. Dark ink on gold gives 10.53:1 in dark theme and 5.69:1 on the default light CTA. Light-theme gold text on canvas gives only 3.18:1. Use #765A28 for normal-size linked text (5.89:1) and underline it. For a light-theme filled hover using #8C6D30, white text gives 4.83:1. These are calculated solid-color pairs. Check overlays, focus rings, borders, disabled states and actual text sizes in the rendered UI. Status color accompanies a text label and never represents live inventory.

## Implemented scales

| Element | Specification |
|---|---|
| Type | Cormorant Garamond headings and DM Sans body. Self-hosted Latin variable WOFF2 files cover weights 400–700 and use font-display swap. Display 44–80px, section 32–48px, unit heading 24–32px, body 16–18px at 1.5 line height, compact labels 14px. Use rem units and verify zoom. |
| Space | 4, 8, 12, 16, 24, 32, 48, 64, 96 and 144px. Gutters 20/32/48px. Reading measure about 65 characters. Maximum composition width 1440px. |
| Layout | Single readable column on narrow screens. Expand facts and gallery when the content fits. At wide sizes pair one dominant photo with two supporting images. Preserve the DOM reading order. |
| Controls | 1px visible boundary where required, 2–4px corners, proposed touch area 44px. Let date controls and long rental options wrap. Keep labels visible above fields. |

## Interaction and imagery

Follow system color preference on first visit and preserve the visitor’s explicit choice. Give the theme switch an accessible name and state. Aim for direct control feedback. Decorative 300–600ms fades follow the PDF. With reduced motion, remove parallax and reveal delays and keep content visible. Check keyboard focus order and use an offset focus indicator visible against both themes. A sticky mobile CTA must clear safe areas, errors and focused controls.

Each unit shows identity, supported duration, capacity and pricing basis before the form. Active, hover, focus, selected, invalid, empty and prototype-disabled states need distinct cues. Attach errors to fields, retain entries after validation and explain when a prototype cannot open WhatsApp. Use a plain empty state when no unit is eligible.

Use licensed room, building and amenity photos with dimensions, intentional focal points and truthful color. Mild warm grading can connect images across a spread. Avoid aggressive cropping, heavy overlays that conceal room detail, artificial ratings, decorative dashboards, repeated promo cards and oversized heroes that hide the offerings. Verify both themes at 320, 390, 768 and 1440px, 200% zoom, keyboard and reduced motion before accepting UI. The proposed scales require a real unit and representative Indonesian copy for approval.


### Component usage

- The shell provides a skip link, Lunar Property wordmark, primary navigation and footer. The header uses the supplied crop of Logo (4) as a transparent WebP and darkens it on light surfaces. The home link takes its accessible name from the site settings. The prototype badge identifies the sample routes. The browser and Apple touch icons use the moon-and-building mark from Logo (1).
- Use `button` and `button--primary` for native actions or navigation styled as a button. Use `text-link` for prose navigation, `field` and `field-control` for labeled controls, and `badge` for short factual labels. `editorial-card` provides a bordered surface with a split variant. Control borders, focus, error and disabled states have independent roles.
- The responsive shell uses 20, 32 and 48px gutters. A 7:5 editorial grid starts at 896px. The first detail image spans the gallery width. The landing and catalog share a 3:2 cover and the same Velite-backed offering summary. `MediaFigure` preserves the image description and credit. Art-direct the homepage hero crop against the licensed property photography before launch.

The bundled fonts have accompanying license files in `public/fonts/`. Review owner artwork and demo media separately when preparing a distribution copy. [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) · [Cormorant OFL](public/fonts/cormorant-garamond-OFL.txt) · [DM Sans](https://fonts.google.com/specimen/DM+Sans) · [DM Sans OFL](public/fonts/dm-sans-OFL.txt)

## Motion in the apartment journey

Keep the first rendered frame readable and the selected hero image stationary at full opacity. The homepage preloads only the responsive image selected by the theme provider. Theme changes keep the visible palette and artwork in place until the incoming hero image decodes. A single 520ms document crossfade blends the old and new scenes, including the reading gradient, hero copy, navbar and stay search. Reduced motion or browsers without native view transitions apply the prepared appearance immediately.

`app/hero-assets.ts` maps the 1536 × 1024 WebPs for Golden Hour and Moonlight. Both use the same crop, perspective and building alignment. Golden Hour pairs warm ivory with charcoal and bronze. Moonlight pairs charcoal with warm ivory and soft gold. Each captured scene includes its own artwork, canvas, reading gradient and copy palette.

| Moment | Treatment |
|---|---|
| Landing | Headline settles upward by 8px over 560ms. Intro copy follows one 65ms beat later. Both start at full opacity. Keep the CTA available throughout. |
| Editorial section and navigation | A short champagne rule extends as the featured heading enters the viewport in browsers with view timelines. A newly mounted catalog or detail heading settles on entry. Navigation links draw an underline on hover and keyboard focus. |
| Offering and CTA | Fine-pointer hover or keyboard focus enlarges the cover to 1.025 inside its reserved frame. CTA arrows travel 0.2rem on intent. Touch gets press feedback without a hover prerequisite. |
| Theme and inquiry | Crossfade the prepared theme as one scene. The theme control follows the committed palette. The local message preview uses a 360ms reveal. |

Use `--motion-feedback` (180ms) for control feedback, `--motion-entrance` (560ms) for a single editorial entrance and `--motion-beat` (65ms) for the second element only. `--ease-settle` starts quickly and settles without overshoot. Restrict moving elements to transforms and opacity. Keep links, hit areas, image dimensions and focus outlines stable. Avoid exit delays or repeated staggered lists. Scroll position stays under visitor control.

With reduced motion, render the final composition immediately. Show the focus ring and the active theme state without movement. Unsupported scroll timelines keep the existing divider. Verify motion in both themes by keyboard, mouse and touch, including a visit with JavaScript disabled.

## Homepage stay search

Use a floating four-column dock at the bottom of the homepage for check-in, check-out, guests and Check availability. Show it from 1024 CSS pixels when the primary pointer supports precise hover. The dock contracts after scrolling and moves immediately with reduced motion. Open the date and guest panels on the side with more viewport room, cap their height and scroll inside the panel when needed. Opening a panel keeps the homepage scroll position. Use the same two-month date panel for both fields and underline the date being edited. Adults and children count toward the published guest capacity.

Match the stay length and guest count against enabled nightly options in the published catalog. Display results on the homepage and direct visitors to the matching apartment details. The property confirms availability separately.

## Apartment detail and inquiry

Pair the introduction and unit facts with a dominant gallery image on desktop. On smaller screens, place the gallery after the heading and stack the facts and form. Supporting images retain their aspect ratios in two masonry columns. The scroll area is capped at the height of two rows of 4:3 thumbnails and supports keyboard scrolling. Selecting a supporting image opens its full-size dialog. Preserve alternative text and image credits. Render facilities and optional address only when supplied by Velite.

The floating CTA opens the unit disclosure and yields to the form while it is open. The shadcn/ui Native Select uses Tabler and the existing Lunar field, border and focus tokens. Errors sit beside the relevant fields, with focus sent to the first invalid field. Editing invalidates the previous message preview. At high zoom, the masthead layout follows its available inline width so the wordmark and theme control can stay clear of each other.
