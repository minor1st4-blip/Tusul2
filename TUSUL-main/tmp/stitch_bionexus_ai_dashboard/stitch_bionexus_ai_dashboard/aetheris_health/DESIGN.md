---
name: Aetheris Health
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#ecb2ff'
  on-secondary: '#520071'
  secondary-container: '#cf5cff'
  on-secondary-container: '#480063'
  tertiary: '#dcffe2'
  on-tertiary: '#00391d'
  tertiary-container: '#00f990'
  on-tertiary-container: '#006d3c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ecb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#5bffa1'
  tertiary-fixed-dim: '#00e383'
  on-tertiary-fixed: '#00210e'
  on-tertiary-fixed-variant: '#00522c'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.08em
  data-mono:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.02em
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
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system embodies a "Precision-Tech" aesthetic, merging the sterile reliability of clinical environments with the visionary energy of high-performance AI. The UI is designed to feel like a high-end medical cockpit—authoritative, calm, yet undeniably advanced.

The style leverages **Glassmorphism** for information layering and **Soft Neumorphism** to create tactile depth within a dark-mode environment. This combination ensures that the interface feels like physical hardware made of light and glass. The personality is premium and startup-centric: it avoids the clutter of legacy medical software in favor of a hyper-efficient, data-driven experience that evokes a sense of "the future of care."

## Colors

The palette is anchored in a deep, "Void Black" (`#0B0E14`) to provide maximum contrast for neon accents. 

*   **Electric Blue & Cyan:** Used for primary actions, data visualization, and "active" AI states.
*   **Vibrant Purple:** Reserved for secondary insights, high-value alerts, and depth-defining gradients.
*   **Emerald Green:** Used exclusively for "Healthy," "Stable," and "Success" indicators to maintain clinical clarity.
*   **Backgrounds:** Use a tiered dark scale rather than pure black to allow for soft neumorphic shadows and glass blurs to be visible.

## Typography

This design system utilizes a dual-font strategy. **Space Grotesk** provides a technical, geometric edge for headlines and data points, reinforcing the futuristic AI narrative. **Inter** handles all body copy and functional labels, ensuring maximum readability for clinical data. 

To maintain a premium feel, use generous line heights for body text and tight tracking for large display headers. Use the "data-mono" style specifically for patient vitals and time-series metrics.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** with significant horizontal padding to create a focused "command center" feel. Spacing follows a strict 8px rhythmic scale. 

The philosophy focuses on "Data Islands"—logical groupings of information separated by generous whitespace (`lg` or `xl` units). Containers should not feel cramped; the AI needs room to "breathe." Margins are wide (`32px`) to separate the interface from the browser or hardware edges, emphasizing the floating glass aesthetic.

## Elevation & Depth

Hierarchy is achieved through a mix of **Backdrop Blurs** and **Dual-Tone Shadows**. 

1.  **Ground Floor:** The base background (`#0B0E14`).
2.  **Glass Layer:** 40% opacity surfaces with a `20px` backdrop blur and a `1px` semi-transparent white border (inner stroke) to simulate a glass edge.
3.  **Neumorphic Pop:** For interactive elements like buttons or toggle cards, use subtle top-left highlights and bottom-right shadows (`#000000`) with very low opacity to create an "extruded" effect from the glass.
4.  **Glowing State:** High-priority elements use an outer "bloom" or neon glow matching their accent color (e.g., a `15px` blur on a Cyan border).

## Shapes

The design system uses a **Rounded (Level 2)** shape language. The default radius is `0.5rem` (8px), which strikes a balance between clinical precision and modern approachable SaaS software. 

*   **Cards & Modals:** Use `rounded-xl` (1.5rem / 24px) to emphasize the soft, high-tech glass aesthetic.
*   **Buttons:** Use `rounded-lg` (1rem / 16px) to make them feel tactile and "clickable."
*   **Data Chips:** Use pill-shapes (full rounding) to differentiate them from actionable buttons.

## Components

### Buttons
Primary buttons feature a subtle gradient from Cyan to Electric Blue with a `2px` glow on hover. Secondary buttons use the glassmorphic style (blurred background) with a thin white border.

### Glass Cards
The primary container for all dashboard widgets. They must feature a `1px` border with `10%` white opacity and a `backdrop-filter: blur(12px)`. The top edge should have a slightly brighter "light leak" stroke to simulate depth.

### Input Fields
Softly recessed (neumorphic "inset" shadow) with a dark background. On focus, the border transitions to a Cyan glow and the label floats above the field in the "label-caps" typography style.

### Data Visualizations
Charts should use glowing neon lines. Areas under curves should use a soft gradient fade from the accent color to transparent. Avoid solid grid lines; use a very faint dotted pattern or no grid at all.

### Status Indicators
Small, pulsing circular glows. A green pulse for "Live Monitoring," a purple pulse for "AI Analyzing," and a cyan pulse for "System Ready."