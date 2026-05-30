---
name: Elysian Access
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#cecece'
  on-tertiary: '#2f3131'
  tertiary-container: '#b2b3b3'
  on-tertiary-container: '#444546'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.4'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 40px
  container-padding-mobile: 20px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is anchored in the concept of **Discreet Hospitality**. It moves away from the aggressive aesthetics of security software and toward the refined experience of a world-class concierge. The target audience includes high-net-worth residents and professional estate managers who value precision, privacy, and aesthetic continuity.

The style is **Corporate Modern with Tactile Minimalism**. It utilizes a "dark-mode first" philosophy to evoke prestige and reduce visual fatigue. The visual language is defined by expansive negative space, high-contrast typography, and metallic accents that act as directional cues rather than mere decoration. The interface should feel institutional—reliable and permanent—yet deeply personal and welcoming.

## Colors

The palette is a curated selection of "Industrial Luxury" tones. 

- **Matte Black (#121212):** Used as the primary canvas to create an infinite depth effect.
- **Graphite (#1C1C1C):** Used for elevated containers and surfaces to provide subtle structural separation.
- **Champagne Gold (#D4AF37):** Reserved for primary actions, critical branding elements, and active states. It should be used sparingly to maintain its perceived value.
- **Ivory (#F5F5F5):** The primary text and iconography color, providing a softer, more sophisticated contrast than pure white.
- **Metallic Accents:** Subdued gradients (Champagne Gold to a darker bronze) are used on high-level interactive elements to simulate physical material.

## Typography

Typography follows a strict hierarchical structure. **Hanken Grotesk** is utilized for headlines to provide a sharp, contemporary edge that feels engineered yet elegant. **Inter** handles all functional and body text, ensuring maximum legibility across complex data sets and administrative panels.

Large display titles should use tighter letter spacing to create a compact, "editorial" look. Small labels and captions must use increased letter spacing and uppercase styling to maintain clarity against the dark background.

## Layout & Spacing

This design system employs a **Fixed-Fluid Hybrid Grid**.
- **Desktop:** A 12-column grid with a maximum content width of 1440px. Sidebars are fixed at 280px, while the main content area remains fluid.
- **Tablet:** An 8-column grid with 32px margins. Sidebars collapse into a persistent bottom bar or a "hamburger" overlay.
- **Mobile:** A 4-column grid with 20px margins.

Spacing follows an 8px linear scale. Large "Stack" units are prioritized to ensure the UI feels uncrowded and premium. Luxury is expressed through the generous use of whitespace between disparate functional groups.

## Elevation & Depth

Hierarchy is established through **Tonal Stacking** rather than traditional heavy shadows.
- **Level 0 (Floor):** Matte Black (#121212) background.
- **Level 1 (Card/Section):** Graphite (#1C1C1C) with a 1px subtle border (#2A2A2A).
- **Level 2 (Popovers/Modals):** Dark translucent surfaces with a 20px backdrop blur (Glassmorphism) and a faint Champagne Gold outer glow.

Shadows, when used, are "Deep and Diffused"—low opacity (15-20%) with a wide spread (40px+) to suggest the object is floating gracefully above the surface.

## Shapes

The shape language is **Softly Architectural**. A radius of 0.25rem (4px) is the standard for most functional elements (inputs, small buttons) to maintain a sense of precision and "tech-luxe." 

Larger containers and primary call-to-action cards may use up to 0.75rem (12px) to feel more approachable. Circular shapes are reserved exclusively for user avatars and status indicators to provide a clear organic contrast against the geometric grid.

## Components

### Buttons
- **Primary:** Champagne Gold gradient background with Matte Black text. High-shine finish.
- **Secondary:** Transparent with a 1px Graphite border and Ivory text.
- **Tertiary:** Text-only, Ivory color, with an underline appearing only on hover.

### Input Fields
Inputs are Graphite (#1C1C1C) with a bottom-only border in Gold for the active state. This mimics high-end stationery or architectural forms.

### Cards & Containers
Containers use a subtle "Metalic Inner Glow"—a 1px top border that is slightly lighter than the surface color to simulate light catching the edge of a physical material.

### QR Codes
QR codes should be treated as "Digital Jewels." Frame them with thin Gold corners and ensure the center logo is perfectly integrated into the pattern.

### Navigation
The sidebar uses a "Active Highlight" consisting of a Gold vertical bar on the left and a subtle Gold-to-transparent gradient background for the active list item. Icons must be thin-stroke (1.5px) and monochrome.