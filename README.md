# Shamsi Repeat Preview | تکرار شمسی
A Persian RTL React/TypeScript tool. It starts with the chosen valid Jalali date and generates it plus the next five eligible monthly dates.
- **Last day:** clamp short months, then return to the original day when possible.
- **Skip:** omit months without the original day. Invalid starting dates are rejected rather than changed.
- All six events are standalone RFC 5545 `VEVENT` records with date-only Gregorian starts, no RRULE and no timezone conversion. Importing the same export twice can duplicate it; export IDs are regenerated for each new download. No accounts, telemetry, APIs or storage.
- Gregorian conversion: Jalaali JS (start years 1200–1600). No holiday calculation or synced recurrence.
- Open `Shamsi-Repeat-Preview.html` in a recent browser to run offline. It has no external assets.
- Development: Node 22.12+; `npm ci`, `npm run build`, `npm test`, `npx playwright install chromium`, then `npm run browser`. The built single-file preview is at `dist/Shamsi-Repeat-Preview.html`.
- Compatibility: automated browser download and iCalendar parsing; no signed-in calendar app import was performed.
