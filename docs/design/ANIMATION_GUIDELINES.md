# Aurora Light motion

Motion clarifies location, input or outcome. Use CSS transitions for state changes, keyframes for short sequences and SVG for precise marks. Standard ease is cubic-bezier(.2,0,0,1), exit is cubic-bezier(.3,0,1,1), ambient is ease-in-out and progress tracking is linear. Use standard unless specified. Durations below are milliseconds except where marked in seconds.

| Effect | Trigger and implementation | Limit and static alternative |
| --- | --- | --- |
| Pointer ripple | On primary button pointer activation, map client position to local bounds. Expand a clipped circle to the farthest corner with scale and opacity over 500. | Skip icon tools, destructive controls and repeated chat actions. Keyboard uses pressed color. |
| Press | Scale button to 0.97 over 120 and restore over 120 on release, cancel or blur. | Keep target geometry fixed. Skip inputs and toggles. Use color only when reduced. |
| Card lift | On fine hover translate an actionable discovery or recommendation card up 4px within the 3–5px range over 200. | No static cards, lists or touch lift. Focus shows outline without movement. |
| Radial spotlight | Track a soft 160px radius light on the landing exchange graphic. Translate a pointer-transparent layer once per frame, fade out over 160 on leave. | Fine hover only. No trails or global listeners. Use static light otherwise. |
| Gradient border | Rotate a clipped decorative gradient behind one featured illustration over 8s linear. | One cycle, no form fields or status borders. Use fixed border instead. |
| Aurora | Translate hero or dashboard welcome washes by at most 3% over 18s ambient. | One background only, outside dense work areas. Static on compact or reduced views. |
| Scroll reveal | On landing section intersection at 15%, fade from 0 to 1 and rise 12px over 320 once. | Exclude above-fold content and focus targets. Default visible without observer or on deep link. |
| Stagger | First recommendation group enters over 240 each with 50 intervals capped at 200 total delay. | Skip live filters and long lists. Render all immediately otherwise. |
| Route change | Fade incoming main content and move 4px over 200 on pathname change. | Preserve shell, focus heading immediately. Skip query changes and room media. Instant replacement when reduced. |
| Dialog | Fade backdrop and move panel from 8px to rest over 240, reverse over 240 with exit curve. | Never delay focus handling or dismissal. Instant open and close alternative. |
| Navigation | Translate active underline or rail between measured destinations over 180. | No initial load sweep. Keep static current marker and label. |
| Skeleton | Translate a highlight across reserved blocks over 1.4s linear for up to three passes. | No shimmer in message history or when reduced. Retain static placeholders and loading text. |
| Counters | Animate confirmed dashboard or balance changes over 400 using elapsed frame time. | Expose final value immediately to readers. Never animate ledger rows, estimated credits or initial unknown values. |
| Profile completion | Scale a left-aligned fill to a returned fraction over 360. | No invented percentage or teaching unlock. Show static task list if no formula exists. |
| Skill illustration | Highlight paired skills on tap, focus or hover with SVG stroke reveal over 280. | Landing or match explanation only. Keep both text directions available without motion. |
| Typing | Pulse three dots in opacity over 900 ambient at 120 offsets while a real typing signal is current. | Stop on timeout or message. Show static typing text, announce only state changes. |
| Audio waveform | During permitted active audio use native AnalyserNode levels, scale a bounded bar set at up to 24 fps, linear. | No extra mic access, recording or simulated audio. Show static speaking or muted state when unavailable. |
| Success check | Draw SVG path over 260 after acknowledged save or request. | Never imply verified evidence. Static icon and outcome text suffice. |
| Toast | Fade and translate 8px into view over 180, fade out over 140 exit. | Keep urgent or actionable errors until dismissed. Static feedback for reduced motion. |
| First exchange | After confirmed first completion, brighten a check halo once over 650 ambient. | No particles, replay on reload or speculative reward. Use a plain congratulations message. |
| Focus and input | Apply focus ring immediately. Transition border color and hint opacity over 150 on focus or validation. | No shaking, moving labels or invisible errors. Keep inline text immediately readable. |

## Runtime rules

- Landing may use one ambient layer and a single active illustration. Account forms stay still. Dashboard uses short data and card entrances. Discovery prioritizes fast filtering. Messages and classroom reserve motion for live signals. Settings, credits and feedback use action feedback only.
- Honor prefers-reduced-motion and any in-app reduction request, including changes while mounted. Disable movement, shimmer, stagger and count interpolation. Keep focus, final states and accessible status text. Give pause or stop control for extended automatic motion or end within five seconds. Avoid flashing and looping decoration over reading tasks.
- Use pointer events with hover and pointer capability checks. Cache bounds on entry, refresh on resize or scroll, batch reads before writes and store the latest coordinates outside React render state. Touch uses direct activation and cancel handling. Never depend on hover or suppress default scrolling.
- Prefer transform and opacity. Avoid animating layout, large blurs and shadows. Limit will-change to active elements. Aim for 60 fps on representative devices, inspect dropped frames and remove decoration first. Pause hidden or offscreen work. Keep one pending animation frame per effect.
- On rerender or unmount cancel frames, timers and animations, remove pointer, visibility and preference listeners, disconnect observers and audio nodes, close owned audio contexts and release temporary ripple nodes. Do not stop shared call tracks from a visualizer. Handle cancellation without relying solely on transitionend. Verify repeated mount, Back, tab hiding and reduced-motion toggling leave no duplicate handlers.
