# Aurora Light · SkillSwap

**Learn. Teach. Connect. Grow.** Use SkillSwap in the wordmark, document titles, accessible labels and system messages. Write in sentence case with short verbs and concrete skill names. Lead with what someone can learn or teach. Avoid invented numbers, testimonials, trust claims and payment language.

## Direction and reference audit

The [source inventory](PAGE_BLUEPRINT.md) shows a consistent academic workspace with grouped navigation, complementary skill lists, evidence close to the skill, predictable profile sections and an isolated dark classroom. Keep the 8px rhythm, white surfaces and quiet dividers. Draw on Linear's alignment, Vercel's hierarchy, Raycast's restrained lighting and Notion's readable spacing without reproducing branded elements.

The original uses Inter throughout, Source Code Pro for figures, outline symbols, indigo actions and pale slate backgrounds. Add distinct heading shapes and selective violet and cyan light. Use one focal area per view. On landing, pair a short headline with an illustrative two-way skill exchange. On the dashboard, prioritize the next session over decorative metrics. In discovery let names and reciprocal skills lead. Use rows for dense histories, avoiding nested cards.

Observed conflicts include different credit precision and navigation labels, missing mobile sections, links to absent HTML paths, static counts that differ from rows, mandatory wizard versus optional registration, and numeric match scores despite the original guidance. The original component sticker sheets are absent. Reference HTML, external assets, Tailwind configuration and inline scripts are study material only. Build from the [approved stack](../TECHNOLOGY_STACK.md).

## Color roles

Use the following CSS custom property suffixes under the --ss- prefix.

| Token | Value | Application |
| --- | --- | --- |
| primary | #4F46E5 | Main action, active destination, links |
| primary-hover | #4338CA | Hover and emphasis |
| violet | #8B5CF6 | Illustration and gradient accent |
| cyan | #06B6D4 | Secondary light and skill connectors |
| background | #F8FAFC | Page canvas |
| surface | #FFFFFF | Cards, forms, menus |
| surface-secondary | #F1F5F9 | Grouped controls and alternate rows |
| text | #0F172A | Titles, primary copy, active video canvas |
| text-secondary | #475569 | Supporting content |
| text-muted | #64748B | Metadata on white |
| border | #E2E8F0 | Decorative dividers |
| success | #059669 | Confirmed actions |
| warning | #D97706 | Attention, pending |
| error | #DC2626 | Failure, destructive action |
| info | #2563EB | Informational cue |

Use white text on solid primary. Pair semantic markers with a legible text label and icon. Use primary text on pale tinted fills for warnings and successes. Avoid small white labels on amber, cyan or green. Use secondary text on tinted backgrounds. Outline necessary control boundaries with muted slate or stronger. Reserve dark surfaces for active media with light controls and a solid backing over video.

## Type and geometry

- Headings use Plus Jakarta Sans, then Inter, system-ui, sans-serif. Display 32/40 to 56/64 at 700, page title 26/34 to 36/44 at 700, section 20/28 to 24/32 at 600, card title 18/24 at 600. Pairs give size and line height in px equivalents. Use up to −0.02em tracking on large headings.
- Body uses Inter, system-ui, sans-serif. Default 16/24 regular, dense rows 14/22 regular, actions 14/20 semibold and metadata 13/18 medium. Use Source Code Pro, ui-monospace, monospace with tabular figures for balances, durations and selected timestamps. Allow wrapping. Approve font sourcing and licensing before delivery. Prefer limited weights and swap rendering.
- Use rem units with an 8px base rhythm. Allow 4px between closely related labels and 12px compact padding. Use 8px icon gaps, 16px field gaps, 24px card padding, 32px section gaps and 48–80px public section spacing.
- Radius scale in px is 4 for tiny details, 8 for controls, 12 for compact panels, 16 for feature cards, 20 for dialogs and 9999 for chips. Avatars are circles. Use 1px dividers.
- Flat rows need no shadow. Cards use 0 1px 2px rgb(15 23 42 / 4%). Hover adds 0 8px 24px -8px rgb(15 23 42 / 12%). Dialogs use 0 24px 64px -16px rgb(15 23 42 / 22%) with a 36% slate backdrop.
- Use a 115° indigo → violet → cyan gradient for a small exchange line or featured border. Behind the hero use two broad radial washes at 15% 20% and 85% 40%, fading from 8% indigo and 6% cyan to transparent. Keep body copy on quiet solid areas. No gradients behind forms, conversations or ledger values.
- Use original outline SVGs on a 24-unit grid with rounded 2-unit strokes, currentColor and 16, 20 or 24px display sizes. Pair unfamiliar actions with labels. Hide decorative icons from assistive technology.

## Implementation and acceptance

Keep React JSX and Vite. Load Bootstrap 5 CSS once in main.jsx before future custom CSS in src/styles. Define tokens centrally, map Bootstrap body, border, primary and RGB variables, then set component-local button, alert, form and active-state variables including hover, active, disabled and focus. Scope overrides to SkillSwap classes. Use Bootstrap grid and responsive utilities, React state and native APIs for behavior. Avoid competing Bootstrap JS and React handlers. No added packages, remote scripts or exported HTML.

Target WCAG 2.2 AA. Check normal text at 4.5:1, large text and essential graphics or controls at 3:1. Provide landmarks, skip link, one h1, logical headings, visible 3px indigo focus outline with 2px offset and a contrasting gap, keyboard operation and text alternatives. Test zoom, forced colors, motion preferences and real content lengths. Check live announcements without repeating decorative changes.

Review [components](COMPONENT_GUIDELINES.md), [motion](ANIMATION_GUIDELINES.md) and [responsive behavior](RESPONSIVE_GUIDELINES.md) together. Team review covers typography delivery, icon assets, navigation priorities and motion budget before implementation.
