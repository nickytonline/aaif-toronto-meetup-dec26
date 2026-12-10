# AGENTS.md

Marp deck for the AAIF Toronto meetup, Dec 9, 2026. Copied from `../agntcon-mcpcon-na2026` and re-themed with a light AAIF community-series style. The original talk folders must remain untouched.

## Workflow

- `slides.md` is the talk, including speaker notes. Preserve the speaker's voice and slide order unless asked otherwise.
- `themes/aaif.css` implements the light AAIF event style. No AAIF logo is bundled: the only chrome is the "AAIF Toronto · December 2026" footer. `public/og-title.jpg` (and identical `og.jpg`) is a 1200x630 render of the title slide. Regenerate with `npx marp slides.md --html --allow-local-files --image jpeg --image-scale 2 -o out.jpg`, then crop to 2560x1344+0+48 and resize to 1200x630.
- Run `npm ci`, then `npm run dev`. If port 8080 is occupied, use `PORT=8081 npm run dev`. Do not add a host flag.
- Run `npm run build` to verify HTML, PDF, and PPTX exports. PPTX speaker notes are stripped by the existing build script.
- Do not edit `dist/` or `node_modules/` directly.
- CSS asset URLs are relative to the deck, not the theme file: use `images/...`, not `../images/...`.
- Speaker/content guidance: `.devin/skills/speaker-ai-guidance/SKILL.md`.
- Accessibility guidance: `.devin/skills/accessible-presentations/SKILL.md`.
- QR generation guidance: `.devin/skills/qr-codes/SKILL.md`.
- Lesson/course campaign links use `go.pomerium.com/to26-*` with `utm_campaign=aaif-toronto-2026`. The deck URL is `https://aaif-to26.netlify.app`. Socials stay on `nickyt.co/socials`. Regenerate QR images together when campaign destinations change.
- The talk slot is 30 minutes (6:20 to 6:50 PM on Dec 9, 2026), including questions. The trimmed deck is 24 main slides plus a short appendix.
