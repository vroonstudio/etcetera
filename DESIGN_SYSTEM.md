---
name: "Quick Thoughts — Tactile Index"
description: "A tactile, typewriter-inspired design system for capturing, stacking, and reading quick thoughts on colored index cards."
---

## Overview

Quick Thoughts is a personal desktop web journal built around the physical metaphor of a stacked deck of colored index cards on a warm studio desk. The interface pairs quiet, distraction-free light-mode paper surfaces with saturated, ink-on-cardstock note colors, crisp typewriter monospace typography, and understated editorial chrome.

## Colors

The system anchors its workspace in warm archival paper (`surface`) and deep espresso ink (`on-surface`), reserving vivid cardstock hues (`card-tangerine`, `card-butter`, `card-blush`, `card-forest`, `card-plum`, `card-slate`, `card-coral`, `card-sage`) exclusively for individual thought cards. A flat crimson (`close-red`) is reserved for the top-right dismiss control on an opened note.

```yaml
colors:
  card-tangerine: "#F38400"
  on-card-tangerine: "#1E1204"
  card-butter: "#F6D54E"
  on-card-butter: "#1F1A04"
  card-blush: "#F5BDBA"
  on-card-blush: "#2B1110"
  card-forest: "#1D2E20"
  on-card-forest: "#F1F7F2"
  card-plum: "#2D202F"
  on-card-plum: "#F7EFF8"
  card-slate: "#3A5F72"
  on-card-slate: "#F3F8FB"
  card-coral: "#E85D5B"
  on-card-coral: "#230808"
  card-sage: "#8FB8A2"
  on-card-sage: "#0E2116"
  close-red: "#DC2626"
  on-close-red: "#FFFFFF"
  light:
    primary: "#8D4B00"
    on-primary: "#FFFFFF"
    primary-container: "#B15F00"
    on-primary-container: "#FFFBFF"
    secondary: "#82542C"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDBF8F"
    on-secondary-container: "#784C25"
    tertiary: "#006096"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#007ABD"
    on-tertiary-container: "#FDFCFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F5"
    on-background: "#231A13"
    surface: "#FFF8F5"
    surface-dim: "#E9D7CB"
    surface-bright: "#FFF8F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1E9"
    surface-container: "#FDEADE"
    surface-container-high: "#F7E5D9"
    surface-container-highest: "#F2DFD3"
    on-surface: "#231A13"
    surface-variant: "#F9DDCB"
    on-surface-variant: "#554336"
    outline: "#887364"
    outline-variant: "#DBC2B0"
    inverse-surface: "#392E26"
    inverse-on-surface: "#FFEDE3"
    inverse-primary: "#FFB77D"
  dark:
    primary: "#FFB77D"
    on-primary: "#4D2600"
    primary-container: "#D97707"
    on-primary-container: "#432000"
    secondary: "#F7BA8A"
    on-secondary: "#4C2703"
    secondary-container: "#673D17"
    on-secondary-container: "#E4A97A"
    tertiary: "#96CCFF"
    on-tertiary: "#003353"
    tertiary-container: "#0297E8"
    on-tertiary-container: "#002C48"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A120B"
    on-background: "#F2DFD3"
    surface: "#1A120B"
    surface-dim: "#1A120B"
    surface-bright: "#42372F"
    surface-container-lowest: "#150C06"
    surface-container-low: "#231A13"
    surface-container: "#271E16"
    surface-container-high: "#322820"
    surface-container-highest: "#3E332B"
    on-surface: "#F2DFD3"
    surface-variant: "#554336"
    on-surface-variant: "#DBC2B0"
    outline: "#A38C7C"
    outline-variant: "#554336"
    inverse-surface: "#F2DFD3"
    inverse-on-surface: "#392E26"
    inverse-primary: "#904D00"
```

## Typography

**EB Garamond** brings editorial warmth to page headings, **PT Sans** keeps navigation and controls crisp, and **PT Mono** delivers the authentic typewriter voice inside every thought card.

```yaml
typography:
  display-lg:
    fontFamily: "EB Garamond"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "EB Garamond"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "EB Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "EB Garamond"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "PT Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-eyebrow:
    fontFamily: "PT Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-body:
    fontFamily: "PT Mono"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  mono-reading:
    fontFamily: "PT Mono"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first studio layout with a 1280px max-width canvas, generous breathing room around the central card stack, and an 8px base spacing scale. When a note is opened for reading, it expands into a centered vertical sheet with generous top and bottom margins rather than filling the viewport edge-to-edge.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Cards cast soft, warm ambient paper shadows (`shadow-lg`, `shadow-xl`) to convey physical layering in the stack without harsh borders. When a note is opened, the background stack recedes behind a translucent blurred backdrop (`backdrop-blur-md`) while the active vertical card rises forward with a crisp shadow.

## Shapes

Sharp, paper-cut corners (`2px`–`4px`) on physical index cards preserve the authentic cut-cardstock feel, while interactive pills, color swatches, and the flat red close button use `full` or `md` radii.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel tactile and physical: wheel-scrolling cycles cards smoothly between top and bottom of the stack, and clicking a card scales it smoothly into its vertical reading frame while blurring the rest of the deck.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-cycle:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  note-expand:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Unhurried, personal, reflective. Copy feels like handwritten margin notes and personal essays, never corporate software.
- **Capitalisation:** Sentence case for UI actions and navigation; uppercase topic tags paired with lowercase attribution (`"on... DECISION MAKING"`) inside note headers.
- **Terminology:** Always call entries **"Quick Thoughts"** or **"thoughts"**, never "tickets", "tasks", or "records".
- **Button and action labels:** Clear verb phrases (`"New Thought"`, `"Save to Stack"`, `"Back to Stack"`, `"Browse All"`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
