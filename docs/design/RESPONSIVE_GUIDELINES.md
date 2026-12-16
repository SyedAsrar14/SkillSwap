# Aurora Light responsive behavior

Use mobile-first Bootstrap 5 breakpoints and custom CSS. One route and shared state serve all sizes. Adapt to available content width, especially after subtracting navigation. The reference 390px view is a test case.

| Viewport width | Shell | Main layout |
| --- | --- | --- |
| Below 576px | Compact header, five-item bottom navigation | Single column, 16px gutters, 16px gaps |
| 576–767px | Same navigation, wider centered content | 24px gutters, two small metrics when they fit |
| 768–991px | Tablet header with menu button and temporary drawer | 24px gutters, two discovery cards or one wide form |
| 992–1199px | Desktop 248px sidebar, 68px header | 24px gutters, two cards, stack narrow secondary panels |
| 1200–1399px | Persistent sidebar, 68px header | 32px gutters, two or three cards with at least 280px each |
| 1400px and up | Same shell with centered workspace | Cap content near 1280px, three cards and up to four metrics |

## Navigation and layout

- On phones use Home (Dashboard), Discover, Connections, Messages and Profile. Keep text labels. Put Sessions, Skill credits, Notifications, Settings and Sign out in a labeled header menu. Keep alerts reachable even when balance text moves into the menu. Public screens use a compact Login and Start header without signed-in navigation.
- A tablet drawer overlays content, traps focus while open, closes on selection or Escape and restores focus on dismissal. Collapse it when switching to the persistent desktop sidebar. Allow the sidebar to scroll independently on short screens. Keep active navigation visible.
- Account for safe-area insets, fixed bars and keyboard height using dynamic viewport units and scroll padding. Do not cover the last item, focused field or dialog actions. At narrow widths wrap labels and long links. Avoid document-level horizontal scrolling.
- Stack landing copy above the exchange illustration and retain all steps and links. Put dashboard next session and requests before recommendations. Move the public profile details column below identity and skills. Show ledger rows as labeled groups on narrow screens with sign, date, status and detail action intact. Keep an agenda alternative to calendars.

## Type, forms and touch

Use rem-based clamp sizing across the [type scale](DESIGN_SYSTEM.md). Landing title grows from 32px to 56px, page title from 26px to 36px. Preserve body and input text at 16px equivalent. Test line wrapping at 200% text size. Avoid truncating names, action meaning, times or credit values.

Use a centered 440px maximum account form, hiding optional support art first. Single-column fields on phones become paired related fields from 768px when labels fit. Keep errors next to inputs. Stack primary actions on narrow screens. Show booking summary inline before confirmation, beside fields on wide screens. Evidence dialogs may fill the phone viewport with scrollable body and reachable close and submit controls.

Aim for 44×44 CSS px targets with 8px separation. Provide tap alternatives for hover, drag and swipe. Use browse alongside file drop. Preserve pinch zoom, native scrolling, keyboard navigation and visible focus. Avoid activating a card when tapping its inner actions.

## Conversations and classroom

- Messaging below 768px shows either conversation list or thread. Back restores list search, scroll and focus. Hide bottom navigation in an open phone thread when it conflicts with the composer. At larger widths use a 280–320px list and flexible thread when at least 400px remains. Keep composer above the keyboard, wrap URLs and avoid jumping to the bottom while reading earlier messages.
- Classroom uses the available viewport without the main shell. In portrait prioritize remote video with a small self tile clear of controls. In landscape use side-by-side video if space permits. Presentations use contain fitting with a compact participant strip. Audio-only mode keeps names, status and primary controls visible.
- Keep microphone, camera and exit reachable in every orientation. Move secondary controls to More. Use safe-area padding and an opaque control bar. Never force landscape or hide permission errors. Resizing must preserve the same live media elements and session state.

## Acceptance matrix

| Cases | Verify |
| --- | --- |
| 320×568, 390×844, 430×932 and rotated phones | Labels, touch targets, safe areas, evidence upload, composer with keyboard and call controls |
| 768×1024 and 1024×768 | Drawer transition, grids, calendar fallback, profile edits and messaging split |
| 1280×720, 1440×900, 1920×1080 | Sidebar, line lengths, focus travel, dialogs and presentation layout |
| One pixel below and at 576, 768, 992, 1200 and 1400px | No duplicate navigation, lost drafts, clipped cards or remounted calls |
| 200% text, 400% zoom at 1280px, reduced motion and forced colors | Reflow, visible focus, readable status and keyboard access |

During implementation check Chromium, Firefox and Safari including Android and iOS where available. Exercise touch, mouse, keyboard and screen reader flows with long, empty, loading and failed data. Record actual devices, browser versions and skipped cases. This matrix is a future test plan.
