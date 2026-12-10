---
name: "Groomers Smart Attendance Design System"
description: "A crisp, futuristic, and warm international-school SaaS design system for Groomers, uniting Apple/Linear/Stripe clarity with Duolingo/ClassDojo engagement and Singapore American School prestige."
---

## Overview

Groomers Smart Attendance Portal serves school administrators, teachers, students, and families with an interface that balances institutional trust and data clarity with joyful student engagement. Drawing inspiration from Singapore American School's editorial warmth and prestige alongside Stripe, Linear, and Apple's precision, the visual language pairs airy, high-contrast light surfaces (with full dark-mode support) with crisp geometric typography, subtle glassmorphism, and vibrant semantic feedback.

- **Brand Personality:** Trustworthy, futuristic, approachable, and celebratory.
- **Design Style:** Modern SaaS with soft tonal layering, subtle frosted-glass overlays (`backdrop-blur`), ambient shadows, and crisp 1px structural hairlines.
- **Primary Audience:** Super Admins, School Admins, Teachers, and K–12 students scanning in.

## Colors

The palette anchors on Groomers Electric Blue (`#2563EB`) and Cyan (`#06B6D4`), paired with crisp neutral surfaces and high-contrast semantic status tokens for attendance states (Present `#10B981`, Late `#F59E0B`, Absent/Danger `#EF4444`).

- **Brand Primary & Secondary:** `#2563EB` and `#06B6D4` drive primary actions, active navigation states, and data visualizations. Where `#2563EB` is used as a filled button background with white text, `light.primary` steps to `#004AC6` to guarantee WCAG AA 4.5:1 contrast while `brand-primary` preserves `#2563EB` for accents, borders, charts, and containers.
- **Semantic Status:** `success` (`#10B981`), `warning` (`#F59E0B`), and `danger` (`#EF4444`) are reserved strictly for attendance states, alerts, and achievement streaks. Always pair status colors with an icon or text label.

```yaml
colors:
  brand-primary: "#2563EB"
  brand-secondary: "#06B6D4"
  success: "#10B981"
  on-success: "#042F2E"
  success-container: "#D1FAE5"
  on-success-container: "#065F46"
  warning: "#F59E0B"
  on-warning: "#451A03"
  warning-container: "#FEF3C7"
  on-warning-container: "#92400E"
  danger: "#EF4444"
  on-danger: "#1C1C1C"
  danger-container: "#FEE2E2"
  on-danger-container: "#991B1B"
  light:
    primary: "#004AC6"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#00687A"
    on-secondary: "#FFFFFF"
    secondary-container: "#D8F6FF"
    on-secondary-container: "#004E5C"
    tertiary: "#943700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBCD"
    on-tertiary-container: "#581E00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E8EEF5"
    surface-container-high: "#DCE4EE"
    surface-container-highest: "#CBD5E1"
    on-surface: "#0F172A"
    surface-variant: "#E2E8F0"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#93C5FD"
  dark:
    primary: "#60A5FA"
    on-primary: "#0F172A"
    primary-container: "#2563EB"
    on-primary-container: "#EFF6FF"
    secondary: "#22D3EE"
    on-secondary: "#083344"
    secondary-container: "#0E7490"
    on-secondary-container: "#ECFEFF"
    tertiary: "#FFB596"
    on-tertiary: "#581E00"
    tertiary-container: "#7D2D00"
    on-tertiary-container: "#FFEDE7"
    error: "#F87171"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#0B1120"
    on-background: "#F1F5F9"
    surface: "#0B1120"
    surface-dim: "#070B14"
    surface-bright: "#1E293B"
    surface-container-lowest: "#070B14"
    surface-container-low: "#111827"
    surface-container: "#1E293B"
    surface-container-high: "#273549"
    surface-container-highest: "#334155"
    on-surface: "#F1F5F9"
    surface-variant: "#334155"
    on-surface-variant: "#9FACBF"
    outline: "#64748B"
    outline-variant: "#334155"
    inverse-surface: "#F1F5F9"
    inverse-on-surface: "#0F172A"
    inverse-primary: "#2563EB"
```

## Typography

Groomers pairs **Space Grotesk** for display metrics, page titles, and section headers with **Inter** for UI controls, body copy, and data tables, and **JetBrains Mono** for roll numbers, admission IDs, and timestamps. All numerical metrics and table figures use `tabular-nums` for vertical alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.005em
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.02em
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop portal uses a persistent `260px` left navigation rail paired with a fluid main workspace (`max-w-[1440px]`) and a 12-column responsive grid. All spacing adheres to a strict `4px` / `8px` base scale. On tablet and mobile breakpoints, the sidebar collapses into a slide-over drawer and multi-column metric grids stack cleanly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through tonal surface contrast (`surface` → `surface-container-lowest` cards) and crisp `1px` `outline-variant` hairlines, accented by soft ambient shadows on interactive cards and translucent `backdrop-blur` on sticky top bars and floating quick-action overlays.

## Shapes

Generous, friendly corner radii balance SaaS precision with K–12 approachability: `16px` (`lg`) on dashboard cards, `12px` (`md`) on buttons and inputs, `8px` (`DEFAULT`) on inner list rows and badges, and `9999px` (`full`) on status pills and student avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and responsive like Linear and Stripe, with playful springy feedback on student achievement badges and QR scan confirmations. Only `transform`, `opacity`, and color properties animate, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, clear, and action-oriented. Institutional confidence meets encouraging K–12 positivity.
- **Capitalisation:** Sentence case for body text and empty states; Title Case for navigation items, KPI titles, and button labels.
- **Action Labels:** Specific verb-object pairs (`Scan QR Attendance`, `Export Daily Report`, `Add Student`).
- **Numbers & Dates:** Tabular numerals everywhere; percentages to one decimal (`96.4%`), times in 12-hour format (`08:03 AM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
