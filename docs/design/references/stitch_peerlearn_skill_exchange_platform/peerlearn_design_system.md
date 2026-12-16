---
name: "PeerLearn Design System"
description: "A crisp, light-mode academic SaaS design system for PeerLearn, pairing precision Linear-inspired layouts with approachable Notion-like clarity and indigo accents."
---

# PeerLearn Design System

## Overview

PeerLearn is a student-to-student skill exchange, skill matching, and collaborative learning platform. Its interface balances the precision of Linear, the approachable spaciousness of Notion, and the typographic clarity of Vercel—creating a trustworthy, intelligent, and motivational academic SaaS environment.

The visual language is strictly light-themed (with a dedicated dark canvas reserved exclusively for active video calls), built on an 8px spatial grid, crisp 1px borders (`#E2E8F0`), subtle layered elevation, and an indigo-led interactive palette (`#4F46E5`) paired with semantic green (`#059669`) for mutual skill matches and completed sessions.

## Colors

Indigo (`#4F46E5`) anchors all primary actions, active navigation states, and brand identity. Semantic colors are reserved strictly for meaning: green for mutual matches, accepted connections, and completed sessions; amber for pending requests; red for destructive actions and call termination; blue for informational states.

```yaml
colors:
  primary: "#4F46E5"
  on-primary: "#FFFFFF"
  primary-hover: "#4338CA"
  primary-pressed: "#3730A3"
  primary-container: "#EEF2FF"
  on-primary-container: "#3730A3"
  secondary: "#818CF8"
  surface-lavender: "#F5F3FF"
  background: "#F8FAFC"
  on-background: "#0F172A"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-secondary: "#F1F5F9"
  on-surface-variant: "#475569"
  on-surface-muted: "#64748B"
  outline: "#94A3B8"
  outline-variant: "#E2E8F0"
  outline-hover: "#C7D2FE"
  success: "#059669"
  on-success: "#1C1C1C"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEF2F2"
  on-error-container: "#991B1B"
  info: "#2563EB"
  on-info: "#FFFFFF"
  info-container: "#EFF6FF"
  on-info-container: "#1E40AF"
  video-canvas: "#0F172A"
  video-surface: "#1E293B"
  on-video: "#F8FAFC"
```

## Typography

PeerLearn uses **Inter** across all display, heading, body, and UI label roles for crisp legibility and modern SaaS refinement, paired with **Source Code Pro** (`mono`) for call durations, credit figures, and timestamps.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
  title-md:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
```

## Layout & Spacing

The application uses an 8px base spatial system (`4, 8, 12, 16, 24, 32, 40, 48px`). Desktop layouts feature a fixed 248px left sidebar, a 68px top header, and 24–32px main content padding. Mobile layouts (390px) collapse to a single column with a compact header and a 5-item bottom navigation bar (`Home`, `Discover`, `Connections`, `Messages`, `Profile`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-12: 12px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 40px
  section: 48px
  sidebar-width: 248px
  header-height: 68px
```

## Elevation & Depth

Surface hierarchy relies primarily on crisp 1px borders (`#E2E8F0`) and tonal separation between the `#F8FAFC` application canvas and `#FFFFFF` cards. Interactive cards elevate gently on hover with a `#C7D2FE` border illumination and subtle ambient shadow (`0 4px 16px -2px rgba(15, 23, 42, 0.06)`). Modals and floating overlays use a clean elevated surface with soft backdrop dimming.

## Shapes

Corner radii are calibrated by component scale: 8px for buttons and inputs, 12px–16px for cards, 16px–20px for modals, and full pill (`9999px`) for skill chips, status badges, and circular avatars.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated (150ms–300ms), honoring `prefers-reduced-motion`. Interactive buttons transition color smoothly and scale slightly on press. Decorative background effects (soft indigo/lavender gradient lighting and subtle particle fields) are reserved for the Landing Page, Authentication screens, and Dashboard welcome banner, keeping Discover, Connections, Messages, and Settings clean and focused.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, peer-to-peer, and academically credible. Avoids hype, buzzwords, or childish school metaphors.
- **Capitalisation:** Sentence case for headings, labels, and form fields; concise verb-first labels for actions (`Send Request`, `Schedule Session`, `Accept`, `Join Session`).
- **Terminology:** Always use "Skill Credits", "Can Teach", "Wants to Learn", "Mutual Match", and "One-Way Match". Never use monetary terms or fabricated match percentages.
- **Do's and Don'ts:**
  - Do use Material Symbols Outlined (or clean outline SVG icons) — never use emojis as primary interface icons.
  - Do keep light theme across all main screens; use dark canvas only inside active video calls.
  - Don't invent unexplained match percentages; explain compatibility through actual matching skills.
  - Don't include payment gateways, real currency, or fabricated testimonials.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
