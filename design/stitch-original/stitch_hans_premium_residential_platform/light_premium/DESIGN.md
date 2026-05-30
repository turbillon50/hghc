---
name: Light Premium
colors:
  surface: '#fcf9f5'
  surface-dim: '#dcdad6'
  surface-bright: '#fcf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ef'
  surface-container: '#f0ede9'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e5e2de'
  on-surface: '#1c1c1a'
  on-surface-variant: '#4c4547'
  inverse-surface: '#31302e'
  inverse-on-surface: '#f3f0ec'
  outline: '#7d7577'
  outline-variant: '#cfc4c6'
  surface-tint: '#605e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#868383'
  inverse-primary: '#c9c6c5'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c19'
  on-tertiary-container: '#848480'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6e1e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#484646'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e4e2dd'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#474744'
  background: '#fcf9f5'
  on-background: '#1c1c1a'
  surface-variant: '#e5e2de'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 64px
  container-padding-mobile: 24px
  gutter: 24px
  section-gap: 80px
---

## Brand & Style

This design system embodies the "Light Premium" aesthetic, shifting from heavy, dark interfaces to an airy, sophisticated, and residential feel. It targets high-net-worth individuals and discerning users who value space, clarity, and subtle opulence.

The style is **Modern Minimalism with Tactile Luxury**. It prioritizes high-contrast white surfaces against soft, warm backgrounds to create a sense of architectural depth. Emotional responses should range from "calm and curated" to "exclusively accessible." Every element is designed to feel like a physical touchpoint in a luxury boutique hotel—intentional, high-quality, and effortless.

## Colors

The palette is rooted in organic, high-end materials. 

- **Primary (Graphite):** #1C1B1B. Used for the logo, primary headings, and high-importance interactive states. It provides the necessary "weight" to the airy design.
- **Secondary (Champagne Gold):** #C5A059. Used for accents, subtle borders, and premium interactive elements. 
- **Background (Soft Ivory):** #F9F7F2. The foundational canvas that replaces harsh whites or blacks, providing a warm, hospitable atmosphere.
- **Surface (High-Contrast White):** #FFFFFF. Used for cards and containers to pop against the ivory background.
- **Neutral (Warm Grey):** #706F6C. Used for secondary body text and icons to maintain a soft visual hierarchy.

## Typography

This design system exclusively utilizes **Hanken Grotesk** to maintain a sharp, contemporary edge within a luxury context. 

Typography is used to establish prestige. Display and Headline levels are set in **Graphite (#1C1B1B)** with tight letter-spacing to feel curated. Labels and small navigational elements use uppercase styling with increased letter-spacing (0.05em) to mimic the wayfinding found in high-end galleries. Body text is kept in a slightly softer Graphite or Neutral to ensure long-form legibility without breaking the airy aesthetic.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** approach for desktop to create a centered, "concierge" feel, while transitioning to a fluid model for mobile. 

Whitespace is treated as a luxury commodity. Generous margins (`64px` on desktop) and significant vertical gaps between sections (`80px`) prevent the UI from feeling cluttered. Elements should never feel cramped; if in doubt, increase the padding. On mobile, the system maintains a minimum side margin of `24px` to ensure the content feels framed rather than edge-to-edge.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **Soft Graphite Shadows**. 

1.  **Base Layer:** The Soft Ivory (#F9F7F2) background.
2.  **Surface Layer:** Pure White (#FFFFFF) containers. These use very subtle Champagne Gold (#C5A059) 1px borders at 30% opacity or extremely diffused Graphite shadows (0px 12px 32px rgba(28, 27, 27, 0.04)).
3.  **Interactive Layer:** Buttons and active states use a metallic gradient or solid Graphite to "sink" or "lift" from the surface.

Avoid heavy drop shadows or glows. The goal is to simulate the way light hits high-quality paper or matte stone.

## Shapes

The shape language is **Soft and Architectural**. 

A base roundedness of `0.25rem` (4px) is used for input fields and small buttons to keep the look precise and professional. Larger containers and cards utilize `0.5rem` (8px) to soften the overall visual impact. Avoid fully circular "pill" shapes for primary buttons; instead, use the soft-cornered rectangular approach to maintain a more "bespoke" and structured appearance.

## Components

- **Buttons:** Primary buttons use a deep Graphite background with white text. Secondary buttons feature a Champagne Gold metallic gradient (Linear: #D4AF37 to #C5A059) with high-contrast text. All buttons should have a subtle hover lift.
- **Input Fields:** Pure white background with a 1px border in #E0DDD7. On focus, the border transitions to Champagne Gold.
- **Cards:** White surfaces with a 1px Champagne Gold border at 20% opacity. Use generous internal padding (32px).
- **Lists:** Separated by thin, 1px horizontal lines in #E0DDD7. No icons on list items unless they are functional.
- **Chips/Badges:** Small, uppercase text in Graphite on an Ivory background, used sparingly for status indicators.
- **Navigation:** Top-tier navigation uses centered Hanken Grotesk labels with high letter-spacing. The active state is indicated by a subtle Champagne Gold dot or underline.