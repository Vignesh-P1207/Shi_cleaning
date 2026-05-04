---
name: Luminous Hygiene
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadad9'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f3'
  surface-container: '#eeeeed'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#3e4946'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f0'
  outline: '#6e7a76'
  outline-variant: '#bdc9c5'
  surface-tint: '#006b5d'
  primary: '#00695c'
  on-primary: '#ffffff'
  primary-container: '#108474'
  on-primary-container: '#fafffc'
  inverse-primary: '#77d7c5'
  secondary: '#4d6700'
  on-secondary: '#ffffff'
  secondary-container: '#c4f357'
  on-secondary-container: '#526d00'
  tertiary: '#00648b'
  on-tertiary: '#ffffff'
  tertiary-container: '#007eae'
  on-tertiary-container: '#fffeff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#93f4e0'
  primary-fixed-dim: '#77d7c5'
  on-primary-fixed: '#00201b'
  on-primary-fixed-variant: '#005046'
  secondary-fixed: '#c4f357'
  secondary-fixed-dim: '#a9d63c'
  on-secondary-fixed: '#151f00'
  on-secondary-fixed-variant: '#394d00'
  tertiary-fixed: '#c6e7ff'
  tertiary-fixed-dim: '#82cfff'
  on-tertiary-fixed: '#001e2d'
  on-tertiary-fixed-variant: '#004c6b'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
---

## Brand & Style
This design system is built to balance clinical efficacy with high-energy consumer appeal. The brand personality is hyper-clean, refreshing, and dependable, targeting modern households and professional cleaning services who value both sustainability and performance.

The visual style follows a **Corporate / Modern** framework with elements of **Glassmorphism** to mimic the transparency and reflective properties of clean water and surfaces. The interface prioritizes "breathability" through generous whitespace, offset by high-impact chromatic accents that draw the eye to core actions and product benefits.

## Colors
The palette is anchored by a deep Teal (#108474), which serves as the "trust" foundation, signaling depth and professional-grade quality. 

- **Primary (Teal):** Used for navigation, primary headers, and critical interaction states.
- **Secondary (Lime Green):** Extracted from the "S" in the brand mark, this is used for high-energy call-to-actions, "eco-friendly" badges, and success states.
- **Tertiary (Electric Blue):** Represents hydration and hygiene. Used for secondary CTAs, links, and illustrative flourishes.
- **Neutrals:** A range of cool grays starting from a rich off-black text color down to a clinical paper-white background.

## Typography
Plus Jakarta Sans was chosen for its geometric precision and friendly, open counters. Its modern appearance reflects innovation in cleaning technology.

- **Headlines:** Set with tight tracking and heavy weights to command attention on marketing pages.
- **Body Text:** Optimized for legibility with a slightly increased line-height to ensure comfort when reading product descriptions or safety instructions.
- **Labels:** Small caps or bold weights are used for utility text, such as ingredients, size specifications, and button labels, ensuring a hierarchy that feels organized and "sorted."

## Layout & Spacing
The layout uses a **Fluid Grid** model based on a 12-column structure for desktop and a 4-column structure for mobile. 

The spacing rhythm follows an 8px baseline to maintain mathematical harmony. "Airy" layouts are preferred; product cards and content blocks should use the `lg` (48px) spacing for vertical separation to prevent the interface from feeling cluttered—mirroring the result of using the cleaning products themselves.

## Elevation & Depth
This design system utilizes **Tonal Layers** combined with **Ambient Shadows** to create a sense of organized space.

1.  **Base Layer:** Solid white (#FFFFFF) for the primary background.
2.  **Surface Layer:** Soft, low-contrast shadows (0px 4px 20px, 5% opacity of the Teal primary color) are applied to cards to make them appear as if they are floating on a clean surface.
3.  **Active Layer:** For interactive elements like modals or active product cards, a 1px inner border in semi-transparent Electric Blue is used to simulate a "glass" edge, adding a premium, tactile feel.

## Shapes
The shape language is consistently **Rounded**, mimicking the fluid, organic lines of the brand logo. 

- **Standard Containers:** Use a 0.5rem (8px) radius to maintain a professional look.
- **Buttons and Chips:** Utilize the `rounded-xl` (1.5rem) setting to feel approachable and "soft" to the touch, echoing the curved terminals of the logo's typography.
- **Icons:** Should always be contained within circular or highly rounded backgrounds to maintain the "bubble" or "droplet" aesthetic.

## Components

- **Buttons:** Primary buttons use the Lime Green secondary color with white text for maximum "pop." Secondary buttons use a Teal outline with a subtle Electric Blue hover state.
- **Input Fields:** Use a light gray background with a 1px border that turns Electric Blue on focus. Labels sit just above the field in `label-bold`.
- **Product Cards:** Feature a high-gloss image of the product, with price and "Add to Cart" buttons anchored at the bottom. The background of the card remains white to keep the product imagery vibrant.
- **Chips / Badges:** Used for product attributes like "Eco-Friendly" or "Industrial Strength." These use high-saturation Lime or Blue backgrounds with 50% opacity to maintain legibility without being heavy.
- **Checkboxes:** Rounded squares with a Lime Green fill and white checkmark when active, reinforcing the "done/clean" feeling of completing a task.
- **Progress Bars:** Use a gradient from Electric Blue to Lime Green to represent a "deep clean" process or shipping status.