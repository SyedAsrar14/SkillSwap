# SkillSwap page blueprint

This is a proposed React Router map for Aurora Light. Only the temporary initialization screen exists at / today. Paths, access boundaries and extra flows below need team review. No URL implies a backend endpoint. Follow the [project scope](../PROJECT_OVERVIEW.md) and [decision register](../ARCHITECTURE_DECISIONS.md).

## Source inventory and routing

Inspected the [original design system](references/stitch_peerlearn_skill_exchange_platform/peerlearn_design_system.md) and all 22 HTML exports. Numbers link the inventory to the page specifications. Each link points to the original file.

| # | Export | Proposed destination |
| --- | --- | --- |
| 1 | [connection_management](references/stitch_peerlearn_skill_exchange_platform/connection_management/code.html) | /connections |
| 2 | [discover_students](references/stitch_peerlearn_skill_exchange_platform/discover_students/code.html) | /discover |
| 3 | [discover_students_mobile](references/stitch_peerlearn_skill_exchange_platform/discover_students_mobile/code.html) | /discover · compact |
| 4 | [edit_profile_skill_authentication](references/stitch_peerlearn_skill_exchange_platform/edit_profile_skill_authentication/code.html) | /me/edit |
| 5 | [learning_sessions](references/stitch_peerlearn_skill_exchange_platform/learning_sessions/code.html) | /sessions |
| 6 | [login](references/stitch_peerlearn_skill_exchange_platform/login/code.html) | /login |
| 7 | [my_profile_edit_profile](references/stitch_peerlearn_skill_exchange_platform/my_profile_edit_profile/code.html) | /me · populated |
| 8 | [my_profile_no_evidence](references/stitch_peerlearn_skill_exchange_platform/my_profile_no_evidence/code.html) | /me · evidence missing |
| 9 | [notifications](references/stitch_peerlearn_skill_exchange_platform/notifications/code.html) | /notifications |
| 10 | [onboarding_wizard](references/stitch_peerlearn_skill_exchange_platform/onboarding_wizard/code.html) | No route · reuse evidence fields in /me/edit |
| 11 | [public_landing_page_desktop](references/stitch_peerlearn_skill_exchange_platform/public_landing_page_desktop/code.html) | / · wide |
| 12 | [public_landing_page_mobile](references/stitch_peerlearn_skill_exchange_platform/public_landing_page_mobile/code.html) | / · compact |
| 13 | [real_time_messaging](references/stitch_peerlearn_skill_exchange_platform/real_time_messaging/code.html) | /messages and /messages/:threadId |
| 14 | [registration](references/stitch_peerlearn_skill_exchange_platform/registration/code.html) | /register |
| 15 | [session_booking_escrow](references/stitch_peerlearn_skill_exchange_platform/session_booking_escrow/code.html) | /sessions/new |
| 16 | [session_completion_feedback](references/stitch_peerlearn_skill_exchange_platform/session_completion_feedback/code.html) | /sessions/:sessionId/feedback |
| 17 | [session_discontinued_confirmation](references/stitch_peerlearn_skill_exchange_platform/session_discontinued_confirmation/code.html) | /sessions/:sessionId · discontinued state |
| 18 | [settings](references/stitch_peerlearn_skill_exchange_platform/settings/code.html) | /settings |
| 19 | [skill_credits](references/stitch_peerlearn_skill_exchange_platform/skill_credits/code.html) | /credits |
| 20 | [student_dashboard](references/stitch_peerlearn_skill_exchange_platform/student_dashboard/code.html) | /dashboard |
| 21 | [student_profile](references/stitch_peerlearn_skill_exchange_platform/student_profile/code.html) | /students/:studentId |
| 22 | [video_audio_call](references/stitch_peerlearn_skill_exchange_platform/video_audio_call/code.html) | /sessions/:sessionId/room |

## Shells and flow

- Public landing uses a wordmark linking home, section anchors, Login and Get started. Account forms use a slim brand header and optional supporting panel. Preserve the intended destination through sign-in where permitted. No mandatory teaching steps.
- Signed-in pages share Learning (Dashboard, Discover, Sessions, Skill credits), Communication (Connections, Messages, Notifications) and Account (My profile, Settings). Keep Sign out available consistently. Header contains page title, relevant search, balance link and notification link. Omit duplicate controls. Calls start in context. The reference Calls link has no dedicated destination.
- Use one responsive tree per page. Preserve search, tab and scroll state on Back. Dialogs return focus to their trigger. Deep links must handle unavailable or restricted records without leaking content. The classroom replaces the shell, keeping a visible exit.
- Main journey runs from registration or login to dashboard, discovery, student profile, connection or scheduling, sessions, room and feedback. Messaging and booking permissions remain open. Profile editing is a parallel optional journey.

## Page contracts

Each entry describes regions, actions and recovery. State order in the last line of each entry is loading → empty → error → success. Keep navigation available on partial failures. Never treat missing data as a zero balance or an empty list.

### 11–12 · Landing

Introduce student exchange without payments. Keep the hero, example skill pair, four steps, feature overview, credit explanation, student benefits, final invitation and footer. Compact export drops steps and sections. Restore equivalent content with the same anchor IDs. How it works scrolls to steps, Features and Skill credits to their sections, Login opens /login, Start and Find a learning partner open /register for guests or /discover for members.

Render core copy immediately → omit absent examples → keep text if art fails → focus the target heading after anchor navigation.

### 6 · Login

Email, password, reveal control and account creation link. Sign in submits once, Create account opens /register. Remember me and Forgot password need agreed persistence and recovery behavior.

Show submission progress → blank labeled fields → show a general sign-in failure and allow retry → return to the allowed destination or dashboard.

### 14 · Registration

Name, email, password and confirmation with policy links and consent subject to approved copy. Create account submits registration. Sign in returns to login. Offer exploration immediately after access is established. Never request teaching evidence here.

Disable duplicate submit → show entry guidance → associate field errors and focus the first invalid field → show account outcome and next access step without presuming automatic login.

### 20 · Dashboard

Welcome banner, optional teaching prompt, connections, completed sessions, balance, recommendations, upcoming sessions and pending requests. Edit profile opens /me/edit. Discover and View all open discovery. View profile opens the peer. Send request opens the request dialog. Schedule starts booking, Calendar opens sessions, Join opens an available room, Review opens incoming requests. Metrics link to the corresponding records.

Reserve each widget independently → invite discovery or skill entry → retry only failed widgets → refresh affected counts after confirmed actions.

### 2–3 · Discover

Search by skill or student. Offer proficiency, rating, availability, evidence and mutual interest filters where supported. Sort by available data. Clear filters restores defaults. Keep mobile filters in a sheet with Apply and Reset. Cards expose both skill lists, evidence by skill and available review counts. View evidence opens the relevant public profile section. Request session carries the peer and skill to booking.

Explain a mutual exchange with real overlap, e.g. “Maya teaches Figma, which you want to learn. You teach React, which Maya wants to learn.” For one direction show only the supported sentence. Without overlap show skills without a match claim. Remove percentage scores and trusted filters without a defined basis.

Show card skeletons → offer Clear filters or add learning interests → retry the current query → announce result count and discard stale search responses.

### 21 · Student profile

Show permitted identity, availability, bio, teachable skills with appropriate evidence, learning interests, matching reasons, reviews and ratings with sample sizes. Back restores discovery. Preview opens an accessible certificate viewer. Repository and project links identify external destinations. Connect opens an optional note with Cancel and Send request. Request session opens booking when allowed.

Load profile before secondary content → explain missing public evidence or reviews → handle private or removed profiles with Back → reflect confirmed connection status without duplicate requests.

### 7–8 · My profile

One page covers missing, partial and populated evidence. Show identity, availability, about, teaching and learning lists, evidence grouped by skill, portfolio, reviews and optional completion summary. Edit profile, Add skill and Manage evidence open the relevant edit section. Preview, Open repository and Open project operate on the selected item. Remove prototype state-switch buttons.

Reserve summary space → prompt for optional details while preserving exploration → retry failed sections → refresh saved skills and their individual eligibility.

### 4 and 10 · Edit profile

Personal details, academic information, availability, bio, optional portfolio, teaching skills with proficiency, and learning interests. Add or Remove skill updates the draft. Save changes saves permitted profile information independently of missing teaching evidence. Cancel returns to the profile with a discard prompt for dirty edits. Retire the five-step mandatory wizard and global Complete profile lock.

Add evidence selects a teaching skill and accepts certificate, GitHub repository or completed project details. Offer browse as well as drop, link fields, project description, preview, replace and remove. Explain audience and redaction before submission. Submit evidence sends the selected items for that skill. A general portfolio alone establishes no qualification. No assessment tests.

Each skill needs qualifying evidence before teaching eligibility. Distinguish missing, locally selected and submitted evidence from the authoritative eligibility outcome. Submission does not imply independent verification. Never infer a badge from file presence. Display only approved public details. Learning, login and exploration remain available even if one skill lacks evidence.

Load saved data → offer Add skill → preserve edits on upload or save failure and retry per item → acknowledge saved profile and submitted evidence separately.

### 1 · Connections

Incoming, sent and accepted tabs with counts. View profile opens the peer. Accept or Decline handles incoming requests. Cancel request withdraws a sent request. Message opens a thread, Schedule opens booking and Video call requires an authorized call context. Connection removal needs a defined policy.

Load the active list → offer discovery → reconcile already-handled requests → update membership and counts from confirmed data.

### 13 · Messaging

Searchable conversations, unread counts, peer header, message log, composer and connection status. Choose a thread to open its URL. Send submits text, Retry targets a failed message. Schedule opens booking. Audio and video controls require an allowed room. Attachments need scope approval.

Load history without losing scroll → show Select a conversation or first-message guidance → preserve draft and offer reconnect → reconcile delivery and unread state without duplicating messages.

### 5 · Sessions

Upcoming and completed lists, optional discontinued filter, agenda and calendar views. Include role, peer, skill, local time with zone and status. Book new session opens peer selection or booking. Open row for proposed session details. Join opens the room, Reschedule reopens scheduling for the selected session, Complete and rate opens feedback when allowed.

Reserve agenda rows → offer booking → handle expired or changed sessions by refreshing → update calendar and agenda together.

### 15 · Booking

Review partner and eligible skill, duration, date, time zone, format, objectives, outcomes and summary. Choose a partner first if missing. Back edits details. Review opens a confirmation dialog. Cancel dismisses it. Request session submits once and shows the returned state. Do not automatically enter a room or promise locked credits.

Load availability → suggest another date → retain input on conflict and refresh slots → link to session details with the actual response status.

### 22 · Classroom

Keep participant names and device states, remote and self video, elapsed time, connection indicator, audio-only option and accessible controls. Toggle microphone and camera separately. Presentation, full screen and stopping screen share depend on support and approval. End or Leave opens an explicit confirmation appropriate to the available action. Do not implement the reference intro countdown, automatic pause or settlement dialog.

Show device and connection progress → waiting for peer → handle denied permissions, missing devices and reconnect with a visible exit → on exit release media and return to session status. Offer feedback only when allowed.

### 16 · Completion and feedback

Session summary, participant confirmation state, rating controls and written feedback. Confirm completion records the user's decision. Submit feedback sends the review under approved eligibility rules. Keep those outcomes distinct. Report issue is a proposed path with reason, details, Cancel and Submit pending team decisions.

Load latest status → explain unavailable feedback → retain text and retry only the failed operation → show the returned confirmation or review state without claiming a credit transfer.

### 17 · Session details and discontinued state

Proposed shared detail page for participants, time, objectives, status and available next actions. For discontinued sessions show the actual outcome and any posted entries. View credits opens /credits and Find another partner opens /discover. Do not reproduce the split-payment table.

Load record → show no posted transaction when appropriate → offer refresh or Back to sessions → reflect confirmed status even if balance data remains unavailable.

### 19 · Skill credits

Balance, earned and spent summaries, category filters and dated transaction history with signed changes, peer, skill and status where permitted. Review session opens the related detail. Only display backend-provided categories, precision and totals. No cash conversion or client-side settlement.

Mask unresolved totals → explain an empty ledger → show unavailable balance and Retry → refresh entries and totals together.

### 9 · Notifications

All and Unread filters with counts. Review opens the matching request, Join room checks availability, View ledger opens credits. Mark all as read updates the list after acknowledgement.

Load counts independently → show caught-up message → handle stale targets and retry failed updates → announce the new unread count.

### 18 · Settings

Account details, privacy and presence, reduced motion, microphone and camera preferences. Save persists allowed settings with feedback. Request device access only on explicit action. Delete account requires approved consequences and confirmation before exposure.

Load current values → explain unavailable devices → restore previous values on failed updates → confirm saved preferences and stop device previews.

## Gaps and decisions for review

- Missing full flows include account recovery, policy content, detailed session view, rescheduling and cancellation, connection removal, device checks, reconnect, notification preferences, access-denied and unknown routes. Decide which are inline states. Consider /activity for combined teaching and learning history or add role filters to completed sessions. Show recommendations through Discover unless a separate view is approved.
- Confirm audience of student profiles, evidence visibility, qualification criteria and reviewer, file limits, supported formats, retention, removal consequences and any actual independent verification process. The export's 10 MB example is illustrative.
- Agree on matching and recommendation criteria, profile completion formula, rating dimensions, reputation labels, privacy defaults, messaging permissions, attachment support, unscheduled calls and screen sharing.
- Agree on time zones, availability, session lengths, conflict handling, cancellation, who confirms completion and when ratings become available. The example duration prices, introductory periods, escrow, one-third compensation, two-thirds refunds, dispute freezes and automatic settlement are unapproved. Keep these out of UI promises and calculations.
- Authentication, Firebase, WebSocket protocol, hosting and TURN remain open. Coordinate API status semantics with affected developers. Maintain the 30-day and ₹0 constraints.
