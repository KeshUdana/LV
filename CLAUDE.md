# Leknin Villa website

Static Astro site for a small property in Tangalle, Sri Lanka. It presents the property and sends guests to its Airbnb listings. It takes no bookings or payments.

Read before changing anything: `docs/architecture.md`, `docs/design-system.md`, `docs/performance-budget.md`, `docs/content-inventory.md`, `docs/security.md`.

## Phases

Work phase by phase. Do only what the current phase covers, then stop, report, and wait for the owner's approval before starting the next one. The roadmap and current phase are in `docs/architecture.md`.

## Property information

- Never invent hotel information: no guessed addresses, coordinates, distances, ratings, reviews, amenities or booking links.
- All business facts live in `src/data/property.ts`. Read them from there; do not repeat them in pages or components.
- `null` means unconfirmed. Leave it off the page. Fill it only when the owner confirms the fact, and record that in `docs/content-inventory.md`.
- The name is always "Leknin Villa". Never use a former name anywhere on the site, including metadata, structured data, image descriptions and file names.
- Show no Booking.com link or button while `bookingComUrl` is `null`.
- Use only photographs the property owner has the rights to. No stock or placeholder images.

## The old repository

Never modify `KeshUdana/leknin-house-paradise-web`. It is a source of information and photographs only. Do not copy its code or architecture, and do not trust its facts without checking `docs/content-inventory.md`.

## Never add without approval

- Tracking, analytics, cookies or any third-party script, embed or font request.
- A backend, database, form, login or server-side rendering.
- A custom booking engine. This one is ruled out entirely.
- A UI framework, Tailwind, or a slider or animation library.
- A production deployment, a change to the live domain or DNS, or a paid service.

## Code

- Add a dependency only when the platform, Astro or a few lines of code cannot do the job. Explain why it is needed. Pin exact versions.
- Ship no JavaScript unless HTML and CSS cannot do the job.
- Preserve the design system: use the variables in `src/styles/tokens.css`, not raw values. Use colour roles such as `--color-accent`, not palette names. Logo gold (`--color-accent`) is for lines and ornament, never text.
- Write plain CSS. Use Astro scoped styles for components and `base.css`, `layout.css` and `components.css` in `src/styles/` for site-wide rules.
- Write semantic HTML with one `h1` per page and useful alt text.
- Give every page its own `title` and `description` through `BaseLayout`.
- Do not use inline `<style>`, inline scripts or `style` attributes. The Content Security Policy blocks them.
- Keep photographs in `src/assets/` and serve them through Astro's image tools, never as originals from `public/`.
- Create folders and components when they are first needed, not before.
- This repository is public. Commit no secrets and no private details about the owner or guests.

## Before finishing any change

1. Run `npm run build` and fix every error.
2. If headers, scripts, styles or fonts changed, run `npm run preview` and check the browser console for blocked resources.
3. Compare the result with `docs/performance-budget.md` and explain the performance impact.
4. Update the docs if a decision, fact or limit changed.
