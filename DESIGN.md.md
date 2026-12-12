---
version: alpha
name: Nexarise
description: A bright, optimistic landing-page system with airy blues, vivid greens, and crisp editorial typography.
colors:
  primary: "#1E82E0"
  primary-dark: "#0B2147"
  secondary: "#D6F94F"
  tertiary: "#FFFFFF"
  neutral: "#F5FAFF"
  surface: "#1E82E0"
  on-surface: "#FFFFFF"
  accent: "#0B2147"
  border: "#374151"
  error: "#D64545"
typography:
  headline-display:
    fontFamily: "Poppins"
    fontSize: "150.4px"
    fontWeight: 400
    lineHeight: "180px"
    letterSpacing: "-0.03em"
  headline-lg:
    fontFamily: "Poppins"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: "58.24px"
    letterSpacing: "-0.04em"
  headline-md:
    fontFamily: "Poppins"
    fontSize: "38.4px"
    fontWeight: 400
    lineHeight: "42.24px"
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Poppins"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "0em"
  body-lg:
    fontFamily: "Poppins"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0.04em"
  body-md:
    fontFamily: "Poppins"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0.03em"
  body-sm:
    fontFamily: "Poppins"
    fontSize: "13.6px"
    fontWeight: 400
    lineHeight: "1.4"
    letterSpacing: "0.03em"
  label-lg:
    fontFamily: "Poppins"
    fontSize: "13.6px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.02em"
  label-md:
    fontFamily: "Poppins"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.08em"
  label-sm:
    fontFamily: "Doto"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: "1"
    letterSpacing: "0.18em"
  nav-link:
    fontFamily: "Poppins"
    fontSize: "13.6px"
    fontWeight: 400
    lineHeight: "1.2"
    letterSpacing: "0.02em"
  eyebrow:
    fontFamily: "Doto"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: "1"
    letterSpacing: "0.22em"
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 24px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 28px
  lg: 36px
  xl: 128px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 19px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 19px"
    height: "42px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary-dark}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  input:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.accent}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  chip:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "6px 10px"
---

# Nexarise

## Overview
Nexarise feels optimistic, breezy, and lightly futuristic, with a playful outdoor mood anchored by clean navigation and precise typography. The composition is spacious and image-led, designed to sell atmosphere first and interface second. It suits a brand that wants to feel friendly and aspirational without becoming noisy or overly corporate.

## Colors
- **Primary (#1E82E0):** The core sky-blue surface used for the main background and large atmospheric fields. It gives the interface its bright, open, daytime feel.
- **Primary Dark / Accent (#0B2147):** A deep navy used for contrast, navigation emphasis, and text against light or saturated areas. It keeps the system grounded and readable.
- **Secondary (#D6F94F):** A high-energy lime used for the strongest call-to-action moments. It introduces a fresh, sunlit accent that feels active and modern.
- **Tertiary / On-Surface (#FFFFFF):** Clean white used for text, clouds, borders, and UI highlights. It preserves the airy, high-contrast look.
- **Neutral (#F5FAFF):** A pale near-white for softer panels, inputs, or background relief where pure white would feel too sharp.
- **Border (#374151):** A muted structural border for cards and containers when subtle separation is needed.
- **Error (#D64545):** Reserved for validation or destructive states; it should remain rare so the palette stays serene.

## Typography
Poppins is the primary interface typeface, delivering a rounded, contemporary, highly legible feel. The system leans on light and regular weights for headlines, with stronger 600-weight usage reserved for buttons and key labels. Letter spacing is notably generous in small UI text, which helps the brand feel airy and editorial rather than dense.

Headlines are large and softly tracked, with the display scale creating a calm but confident presence. Body text remains simple and readable, while label and nav styles use tighter, uppercase-friendly spacing conventions. The Doto face can be used for tiny decorative or “signal” text, and should stay rare so it reads like a signature detail instead of a general-purpose font.

## Layout
The layout is fluid and full-bleed, with the hero image occupying the entire viewport width and height. Content is kept sparse, relying on top-right navigation and a single centered call-to-action moment rather than a boxed grid. Spacing should stay generous: use the 8px-based rhythm from `spacing.xs` through `spacing.xl`, with large vertical breathing room between hero landmarks.

Containers, when present, should avoid heavy framing and should use minimal padding around text overlays. The overall rhythm is expansive rather than modular, so section transitions should feel cinematic and continuous. Keep alignment clean and consistent, especially for navigation items and centered microcopy.

## Elevation & Depth
The system is mostly flat, with depth coming from imagery, contrast, and subtle edge definition rather than heavy shadow stacks. Interfaces should feel embedded in the scene instead of floating above it. When surfaces need separation, use thin borders and tonal contrast before reaching for shadows.

The strongest depth cue is the atmospheric contrast between the saturated blue sky, bright white clouds, and layered green landscape. If a shadow is used, it should be soft and restrained, never material-heavy. Avoid glassmorphism, hard drop shadows, or card stacks that would compete with the visual narrative.

## Shapes
The shape language is soft and friendly, with pill-shaped interactive elements and modest card radii. Buttons should feel rounded and approachable, especially primary and secondary actions. Cards can use the smaller `rounded.sm` or `rounded.md` values so they remain structured without feeling rigid.

Overall, the system favors smooth, low-friction geometry over sharp corners. This supports the natural landscape imagery and keeps the UI feeling optimistic and lightweight. Circles and full pills should be used sparingly but consistently for emphasis.

## Components
Buttons are the clearest UI signature in the system. `button-primary` should use the lime `secondary` background with dark text for the strongest CTA, full pill rounding, and compact vertical padding. `button-secondary` should stay transparent with a white outline and white text, ideal for placement over the hero image. `button-link` is a text-only navigation treatment with no border or background, and should remain understated.

Hover states should preserve the brand’s calm energy: brighten slightly, maintain legibility, and avoid dramatic motion or heavy shadow changes. Disabled or inactive buttons should reduce contrast rather than introduce a new hue.

Cards should use the blue `card` surface with a subtle border and minimal padding. They are more like framed content tiles than elevated panels, so do not over-style them with glows or strong depth effects. Inputs should be quiet and readable, using a pale neutral background, dark text, and medium rounding.

Chips and tags should be compact, pill-shaped, and high-contrast. Use them for short status text or small navigational cues only. Navigation links should follow `nav-link` styling: simple, evenly spaced, and light in visual weight.

## Do's and Don'ts
- Do keep the interface spacious and cinematic, letting imagery dominate the page.
- Do use full pill buttons for primary actions and reserve lime for the most important CTA.
- Do maintain high contrast between text and background, especially on the sky-blue hero.
- Do keep typography light and generously tracked for a crisp editorial feel.
- Don't introduce heavy shadows, glossy effects, or dense bordered containers.
- Don't mix in extra accent colors that compete with the blue-green-white palette.
- Don't make labels or navigation overly bold; the tone should stay calm and modern.
- Don't overfill sections with too many components; the composition works because it stays minimal.