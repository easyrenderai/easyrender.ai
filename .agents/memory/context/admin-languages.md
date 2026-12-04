---

name: admin-languages
description: The admin is in all six languages; how it picks its language and what CI enforces
type: project
---

The admin (`apps/web/app/(admin)`, `components/admin-*`) follows the language switch like the app:
`proxy.ts` resolves `?locale=`, then the `er_app_locale` cookie, then English, and remembers the
choice. Admin copy lives in the `Admin*`, `FirstModelAdmin` and `AuthService.adminAccess` namespaces.

- `bun run check:admin-strings` fails on JSX text, text attributes, metadata strings or a message
  file import in an admin file. There is no allowlist: move the string to the message files.
- `lib/messages.test.ts` fails when an admin value in a language equals the English one, unless the
  key is listed in `SPELLED_THE_SAME` (product names, symbols, words a language spells the same).
- Numbers and dates in the admin use the active locale (`intlLocale(useLocale())`, never `'en-GB'`).

**Why:** the admin used to be English-only (and Spanish text in the English and German gift page),
which the UX review flagged.
**How to apply:** add a new admin string to all six files in the same PR; never hard-code a locale.
