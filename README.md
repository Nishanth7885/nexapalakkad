# NEXA Palakkad — nexapalakkad.in

A single-page marketing site for the NEXA showroom in Palakkad, Kerala. Static HTML, CSS and
vanilla JavaScript with Tailwind from a CDN — no build step, no server, no dependencies to
install. Drop it on GitHub Pages and it runs.

---

## Running it locally

Any static file server will do. From the project root:

```bash
python -m http.server 8899
```

Then open <http://localhost:8899>.

Opening `index.html` directly with `file://` mostly works, but the Google Maps embed and the
web manifest need a real HTTP origin, so prefer the server.

---

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. **Settings → Pages → Source**: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. **Settings → Pages → Custom domain**: enter `nexapalakkad.in` and save.
   The `CNAME` file in this repo already contains that domain, so this should be pre-filled.
4. At your domain registrar, point DNS at GitHub:

   | Type  | Name  | Value |
   |-------|-------|-------|
   | A     | `@`   | `185.199.108.153` |
   | A     | `@`   | `185.199.109.153` |
   | A     | `@`   | `185.199.110.153` |
   | A     | `@`   | `185.199.111.153` |
   | CNAME | `www` | `<your-username>.github.io` |

5. Once DNS propagates, tick **Enforce HTTPS** in the Pages settings.

`.nojekyll` is present so GitHub serves every file as-is rather than running Jekyll over it.

---

## Changing the content

Almost everything lives in one file: [`assets/js/main.js`](assets/js/main.js).

### Phone numbers, WhatsApp, address, hours

The `SITE` object at the very top. `phones[0]` is the number every **Call** button dials and the
one WhatsApp opens; the rest render as alternates.

```js
const SITE = {
  phones: [
    { display: '+91 94950 58099', dial: '+919495058099' },
    { display: '+91 94468 58280', dial: '+919446858280' },
  ],
  whatsapp: '919495058099',   // country code + number, digits only, no + or spaces
  email: 'enquiry@nexapalakkad.in',
  hours: '9:00 AM – 6:00 PM · All days',
  rating: { score: 4.7, outOf: 5, count: null, url: '<google maps link>' },
  showroom: { /* name, address, coordinates, map links */ },
};
```

The rating renders as a star row next to the address, with a "Rate us" link to the Google
listing. Set `count` to a number and it displays as "4.7 · N reviews"; leaving it `null` omits
the count rather than inventing one.

Hours appear in three places, all fed from `SITE.hours` except two hard-coded spots kept in sync
by hand: the hero stat strip and the mobile action bar caption in `index.html`.

> **WhatsApp needs a mobile number.** A landline in `whatsapp` produces a link that opens a chat
> with nobody. The `wa.me` format is country code + number with no `+`, spaces or dashes.

The email address `enquiry@nexapalakkad.in` is a placeholder — set up that mailbox or replace it
with a real one.

### Models

The `CARS` array. Each entry drives its card, its detail modal, the filter chips and the two
dropdowns in the enquiry form. Add or remove a model and everything updates together.

**There are deliberately no prices anywhere on the site.** Pricing shifts with variant, month and
offers, so every model routes to a call or a WhatsApp chat instead of a number that goes stale on
the page. If you ever want prices back, they'd need adding to `CARS` *and* to the card, modal and
disclaimer markup.

### Photos

`CAR_IMAGES` maps each model slug to its file:

```js
'fronx': { file: 'assets/img/cars/fronx.png', focus: '66% 50%' },
```

- `file` — the extensions vary because they match each file's **real** format. Renaming a `.webp`
  to `.png` without converting it will break on GitHub Pages.
- `focus` — CSS `object-position`. NEXA's studio shots sit right of centre, hence `66%`.
- `light: true` — use only for a photo on a **white** background. It switches that card to a light
  plate with a multiply blend so the white doesn't render as a glowing box. Leave it off for the
  dark studio shots.

`SHOWROOM_PHOTOS` holds photographs of the premises, rendered as a three-up row under the map:

```js
const SHOWROOM_PHOTOS = [
  { file: 'assets/img/showroom/showroom-1.jpg', alt: 'NEXA Palakkad showroom frontage' },
];
```

Empty the array and the locations section renders the map alone.

> **Check these before launch.** The three photos currently in place genuinely show this showroom
> — two come from the landlord's site (orchidmall.in) and one from a Google Maps contributor — but
> none is the dealership's own copyright. `assets/img/showroom/showroom-4.jpg` is a fourth
> confirmed photo that isn't used (portrait crop, cluttered foreground). Replacing all of them
> with in-house photography is the clean fix. No interior shots exist publicly.

### Copy, sections and layout

[`index.html`](index.html) — all the prose, section order and structure.
[`assets/css/styles.css`](assets/css/styles.css) — the palette (CSS custom properties at the top),
motion, and the handful of components Tailwind utilities can't express.

---

## Every path leads to a call or a chat

The site has no checkout and no lead database — the whole job is getting someone on the phone or
into WhatsApp. So:

- **Every "Book a Test Drive" button opens WhatsApp** with the model already named in the message
  (`initTestDrive` in `main.js`). None of them scroll to a form.
- **"Know More" on a card** opens the spec modal, whose three CTAs are Call, WhatsApp and Test
  Drive.
- **On phones a fixed bottom bar** carries Call Now and WhatsApp at all times; the desktop
  floating buttons are hidden below `lg`. `body` gets 104px of bottom padding so the bar never
  covers the footer.
- **The EMI calculator** sends its result to WhatsApp.

### The enquiry form

GitHub Pages serves static files only, so there is no backend to post to. The form validates the
input, composes a readable message and hands it to WhatsApp with everything pre-filled — the
customer just presses send. There's a "send as email instead" fallback beneath it.

This means **no enquiry data touches a server**, and there's nothing to maintain. If you later
want submissions in an inbox or a spreadsheet, Formspree, Getform or Google Forms all drop into
the existing `<form>` with a single `action` attribute.

---

## What's on the page

| Section | Notes |
|---|---|
| Hero | Three-slide crossfade, pauses when the tab is hidden |
| The Range | 7 models, filterable, each opening a full spec modal |
| Powertrains | Electric, Strong Hybrid, Smart Hybrid, S-CNG, Boosterjet |
| Offers | Qualitative only — no rupee figures, so nothing goes stale |
| EMI calculator | Live sliders, sends the result to WhatsApp |
| Services | Eight service tiles |
| Showroom | Dark-themed map with a custom pin, both numbers, Google rating, directions |
| Enquiry form | Composes a WhatsApp message |
| FAQ | Accordion |
| Mobile action bar | Fixed Call / WhatsApp bar below `lg` |

---

## Accessibility and performance notes

- Every interactive control is a real `<button>` or `<a>`; the modal traps focus and closes on
  <kbd>Esc</kbd>.
- All motion is disabled under `prefers-reduced-motion`.
- The map iframe is deliberately non-interactive: it keeps the overlay pin aligned with the real
  address, and stops the map from trapping scroll on mobile. "Get directions" and "Open in Google
  Maps" handle actual navigation.
- Images below the fold are lazy-loaded, and every one has an `onerror` fallback so a missing file
  degrades to a placeholder rather than a broken icon.

### Tailwind via CDN

The site loads Tailwind from `cdn.tailwindcss.com`, which compiles classes in the browser. That's
what makes this buildless, and it's fine at this scale — but it does mean a small runtime cost and
a console warning about production use. If that ever matters, run the Tailwind CLI to emit a static
stylesheet and swap the `<script>` for a `<link>`; no markup needs to change.

---

## Before this goes live

- [ ] **Confirm both phone numbers**, and check the WhatsApp one is a mobile that the showroom
      actually monitors. (The Google listing shows a third number, 095676 74434, which is not
      used here.)
- [x] ~~Confirm the opening hours.~~ Confirmed by the showroom as **9:00 AM – 6:00 PM, all days**.
      Note the Google listing still advertises different hours — worth correcting there too.
- [ ] Set up `enquiry@nexapalakkad.in`, or change it in `SITE.email`.
- [ ] Swap `SHOWROOM_PHOTOS` for in-house photography (see the note above).
- [ ] Point the footer's Facebook / Instagram / YouTube links at the real accounts — they're `#`
      placeholders right now.
- [ ] Re-check the specification figures in `CARS` against current NEXA literature.
- [ ] The `4.7` rating is a snapshot — it won't update itself. Revisit it occasionally, or drop
      `SITE.rating` if you'd rather not maintain it.

---

## Credits and trademarks

NEXA and Maruti Suzuki are trademarks of Maruti Suzuki India Limited. Vehicle photography is
official press and campaign imagery — see [`assets/img/manifest.json`](assets/img/manifest.json)
for the source URL of every image. This is a dealership site, not the official Maruti Suzuki
corporate website, and the footer says so.
