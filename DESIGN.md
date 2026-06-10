---
name: Syntactic Prism
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#4a4455'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#7b7487'
  outline-variant: '#ccc3d8'
  surface-tint: '#732ee4'
  primary: '#630ed4'
  on-primary: '#ffffff'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#d2bbff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#405065'
  on-tertiary: '#ffffff'
  tertiary-container: '#58687e'
  on-tertiary-container: '#d8e7ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 60px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  container-max: 1200px
---

## Brand & Style
The design system is engineered for high-performance developer portfolios, merging the technical precision of a code editor with the refined clarity of modern editorial design. It utilizes a **Minimalist-Professional** style that prioritizes content legibility and architectural order.

The brand personality is authoritative yet approachable, characterized by significant white space, intentional mathematical rhythm, and a singular high-energy accent. The visual language conveys expertise, attention to detail, and a "code-as-art" philosophy, ensuring that the developer's work remains the focal point against a pristine, distraction-free environment.

## Colors
The palette is anchored by a pure `#FFFFFF` background to maximize clarity and perceived "airiness." 

- **Primary Purple (#7c3aed):** Used exclusively for interactive states, primary actions, and syntax highlighting accents.
- **Surface Strategy:** Layers are defined by subtle shifts in the neutral scale rather than heavy shadows. The primary surface is white, while secondary containers (like code blocks or sidebars) use a very light cool-gray (`#f8fafc`).
- **Contrast:** Text colors adhere to strict accessibility standards. The primary ink color is a deep Slate (`#0f172a`) to ensure maximum readability for long-form technical documentation and case studies.

## Typography
The typography system uses a dual-font approach to reinforce the developer-centric narrative.

- **Primary Typeface (Geist):** Used for all headings and body copy. It provides a clean, systematic look that feels technical yet premium. Tight letter-spacing is applied to larger headings to create a "locked-in" professional aesthetic.
- **Mono Typeface (JetBrains Mono):** Reserved for technical metadata, labels, and code snippets. This creates a clear visual distinction between narrative content and technical data.
- **Hierarchy:** Large display titles use a bold weight with negative letter-spacing for impact, while body text remains balanced for high legibility on light backgrounds.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid** model. Content is centered within a maximum container width of 1200px on desktop to prevent line lengths from becoming unreadable.

- **Grid:** A 12-column grid is used for desktop, collapsing to 4 columns on mobile.
- **Rhythm:** An 8px linear scale (using the 4px base) governs all padding and margins, ensuring a mathematical rigor consistent with software engineering.
- **Negative Space:** Generous margins (64px+) are utilized between major sections to allow the eye to rest and to emphasize the "minimalist" brand value.

## Elevation & Depth
In this light-themed iteration, depth is conveyed through **Tonal Layers and Low-Contrast Outlines** rather than traditional shadows.

- **Borders:** Elements like cards and inputs use a thin 1px border (`#e2e8f0`). This defines the structure without adding visual "weight."
- **Interactive Elevation:** On hover, elements should not "lift" with shadows. Instead, they should shift their background color slightly (e.g., from `#ffffff` to `#f8fafc`) or change border color to the Primary Purple.
- **Layering:** The primary background is `#ffffff`. Secondary containers or code blocks use a subtle `#f8fafc` fill to distinguish them from the main flow of the page.

## Shapes
The shape language is **Soft (0.25rem)**. This subtle rounding maintains a professional and organized feel while avoiding the "aggressive" sharpness of pure brutalism. It suggests precision and modernity without being overly playful or "bubbly." Larger components like cards or modal containers may use the `rounded-lg` (0.5rem) token to emphasize their structural containment.

## Components
- **Buttons:** Primary buttons use a solid Primary Purple background with white text. Secondary buttons use a ghost style: a 1px border of `#e2e8f0` and Slate text, switching to a purple border on hover.
- **Inputs:** Use a `#f8fafc` background with a `#e2e8f0` border. On focus, the border transitions to Primary Purple with a 2px outer ring of the same color at 10% opacity.
- **Cards:** White background, 1px border in `#e2e8f0`. No shadow. Headers within cards should use the `label-caps` typography style for metadata.
- **Chips/Tags:** Small, rectangular shapes with the `code-sm` font. Use a light gray background (`#f1f5f9`) and Slate text.
- **Code Blocks:** Use a specific surface color (`#0f172a` for high contrast or `#f8fafc` for a monochromatic look). If using light mode code blocks, ensure syntax highlighting uses a refined, high-contrast palette that favors the Primary Purple for keywords.
- **Lists:** Bullet points are replaced by small, solid Primary Purple squares or chevron icons to reinforce the technical theme.