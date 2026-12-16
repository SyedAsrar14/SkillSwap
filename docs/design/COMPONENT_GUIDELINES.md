# Aurora Light component contracts

Use [design tokens](DESIGN_SYSTEM.md) and [motion rules](ANIMATION_GUIDELINES.md). Shared primitives belong in src/components, shell composition in layouts, route orchestration in pages and domain behavior in features. Pass labels, data, pending state and callbacks from the owner. Keep network calls and eligibility decisions out of presentation components. Prefer native controls and stable record IDs.

| Component | Responsibility and variants | Behavior and accessibility |
| --- | --- | --- |
| Button | Primary commit, secondary alternative, quiet inline, destructive and icon-only. One primary per decision. | Support rest, hover, focus, pressed, busy and disabled. Preserve width while saving, prevent double submit and name icon buttons. Use links for navigation. Explain unavailable actions nearby. |
| Input | Text, email, password, select, date, time, multiline and file. | Persistent label and optional hint. Associate error via aria-describedby and aria-invalid. Preserve entries after failure. Distinguish read-only from disabled. Reveal password with a named toggle. |
| Search bar | Search form with clear control, optional filters and result count. | Enter submits immediately. For live search debounce about 250ms, ignore stale results and preserve focus. Clear restores the query field. Announce final count politely. |
| Card | Group a titled summary, optional metadata and footer. Static or linked. | Use a heading link for multi-action cards. Avoid nesting buttons in links. Only interactive cards respond on hover. |
| Student card | Compact or full identity, can teach, wants to learn, directional explanation, relevant evidence and actions. | View profile remains primary navigation. Reflect pending or connected state. Explain missing eligibility without exposing private evidence. Never fabricate scores. |
| Skill chip | Teaching, learning, filter and removable selection. | Plain text for descriptive tags, aria-pressed for selectable ones. Name remove action with skill. Move focus to adjacent chip or input on removal. |
| Avatar | 32px list, 40px card, 80px profile. | Fall back to initials or neutral silhouette on failure. Use empty alt near repeated name. Label standalone portraits. Pair presence dot with text if permitted. |
| Evidence preview | Certificate thumbnail and accessible detail, repository link or completed project with summary. | Show associated skill and source. Cover missing, selected, sending, submitted, failed and unavailable. Offer keyboard zoom, close, retry or permitted external open. Label new tabs and restrict URLs to safe destinations. |
| Navigation | Sidebar, header, bottom bar and compact drawer share route metadata. | Use named nav landmarks, aria-current for destination and aria-expanded for drawer. Show unread counts in accessible names. Keep skip link and focus order consistent. |
| Dialog | Confirmation, request note, evidence editor or preview. | Prefer native modal dialog. Label by title, set deliberate initial focus, contain Tab, allow Escape and visible Cancel, then restore focus. Default to safe action on destructive prompts. |
| Toast | Brief outcome or recoverable warning. | Use a persistent live region, polite by default. No focus theft. Pause passive dismissal on hover or focus. Provide Close and persistent inline recovery for errors. |
| Tabs | Related panels such as incoming, sent and accepted. | Use tablist, tab and tabpanel with linked IDs and selected state. Roving focus, arrows, Home and End. Enter or Space activates expensive panels. Use links for distinct pages. |
| Dropdown | Native select for values or disclosure with action buttons. | Show selection, expanded and disabled state. Support Tab through controls, Escape to close and return focus. Dismiss outside without swallowing the next action. |
| Skeleton | Reserved card, text line or list row geometry. | Hide shapes from readers. Mark region busy and provide one loading message. Replace on success, empty or failure. Avoid fake values. |
| Empty state | First use, no results or no permission. | Give context and one appropriate next action such as Add skill, Reset filters or Back. Do not conflate denied access with empty history. |
| Error state | Field, section, offline and full view recovery. | State what failed and what remains saved. Retry the affected operation only. Focus summary after invalid submit. Reserve alert announcements for immediate attention. |
| Progress | Determinate upload or approved completion, indeterminate processing. | Use labeled progress with real value and max, omit value when unknown. Keep task text visible, announce milestones and support retry. |
| Status | Connection, presence, evidence, eligibility, delivery and session state. | Pair icon and explicit label. Distinguish pending, confirmed, failed and unknown without color dependence. Announce meaningful changes once. |

## Composition checks

- In Edit profile keep separate fields for submission, skill eligibility and any independent verification. Show “Evidence submitted” only after acknowledgement. A missing skill document never disables general Save or learning. A public viewer sees only permitted evidence. Explain redaction before upload and never display raw private paths.
- Discovery can show “You can learn Figma from Maya” without a reciprocal claim. Include the reverse sentence only when both lists support it. A profile link and request button remain separate keyboard stops.
- In the classroom use named microphone and camera toggle buttons with pressed state and a separate End action. Communicate permission failure in text. For feedback use labeled radio groups per approved criterion with keyboard selection.
- Exercise long names, translated labels, no avatar, missing evidence, slow responses, offline retry and keyboard-only use before accepting a component. Follow the [viewport matrix](RESPONSIVE_GUIDELINES.md).
