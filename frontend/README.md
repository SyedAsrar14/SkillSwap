# Frontend

Developer 1 owns the React interface, navigation and browser integrations. Coordinate design states and API contracts before implementation. Use npm run dev for the Vite server.

## Profile preview

Edit /me through /me/edit. The current profile, photo and evidence stay in memory until refresh. Use /students/sample-student and /students/42 for independent fictional public examples. The provisional completion count includes name, biography, college and department. It has no effect on permissions.

## Skill evidence preview

Manage evidence under each teaching skill. Save an item to the draft, then save the profile. Cancel discards the relevant editing layer. A complete certificate, project or repository must match the skill ID and its normalized name. Renaming requires checking relevance again. A portfolio is supplementary. These checks do not authorize teaching or verify documents.

Use trusted sample files only. The provisional attachment limit is 10 MiB per PDF, PNG, JPEG or WebP. Browser checks cover size, format and image decoding or basic PDF structure. They cannot detect every unsafe document. Private and public are preferences only. Production requires backend authorization and controlled file access.

## Pending authentication work

The team still needs to agree on credential verification, protected routes, session management, logout and authentication-aware logo navigation. Profile context supplies display data only. It cannot establish identity or authorize access.

Production builds omit the fictional accounts and public samples. Public navigation also needs to reflect real authentication state when available.

See the [Phase 8.1 review and acceptance checks](PHASE_8_1.md) and [project overview](../docs/PROJECT_OVERVIEW.md).
