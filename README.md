# Wedding Invitation Site

A personalised, mobile-first digital wedding invitation. Each guest enters the
**phone number** we invited (or opens a personal **link / invitation ID**) and sees
their own name, message, VIP badge, party size and the events *they* are invited to.

- Static site, no framework, no runtime dependencies (Node 18+ only for the optional local server / check script)
- Guest list lives in `js/guests.js`; no build step
- Accessible, responsive, `prefers-reduced-motion` aware, noindex, strict CSP
- Background music (starts on "Open invitation"), countdown, per-event
  *Add to calendar* (.ics) and *Directions*, WhatsApp / e-mail RSVP

## Quick start

```bash
npm start        # preview at http://localhost:8080  (any static server works)
npm run check    # validates js/guests.js and prints every guest's personal link
```

ES modules don't load from `file://`, so don't double-click `index.html`; use `npm start`,
VS Code Live Server, or deploy.

## 1. Edit the wedding details

Everything about the couple, events, dress code, RSVP numbers and music is in
[`js/config.js`](js/config.js): names, parents, venues, **times with `+05:30` offsets**,
`rsvp.whatsapp`, `rsvp.email`, `siteUrl`. Add couple photos under `assets/` and set
`bride.photo` / `groom.photo`.

## 2. Guest list ([`js/guests.js`](js/guests.js))

One object per invitation:

| Field | Notes |
|---|---|
| `id` | Unique invitation ID (a UUID is hard to guess). Link: `https://your-site/?id=<id>` |
| `phone` | One number or an array; any format, matched on the last 10 digits. `''` = ID/link only |
| `name` | Shown in the greeting and RSVP messages |
| `message` | Personal note; `''` falls back to `defaultMessage` in config |
| `vip` | `true` / `false` |
| `guests` | Party size, or `null` |
| `events` | Event ids from `config.js`, e.g. `['wedding','reception']`. `[]` = all events |

Run `npm run check` after editing: it reports duplicate IDs/phones, short numbers and
unknown event ids, then prints each guest's personal link to send out.

## 3. Deploy

Static files only: publish the repo root on GitHub Pages (Settings → Pages → Deploy from
branch `main`, `/ (root)`), Netlify, Cloudflare Pages, etc. `CNAME` is for the GitHub Pages
custom domain.

## Privacy

`js/guests.js` is a public file: anyone who knows the site URL can open
`/js/guests.js` and read every guest's name, phone number and message. That is fine for
a casual family invitation; if it isn't, don't put phone numbers or sensitive messages in it
(use `phone: ''` and send UUID links), or ask for the server-side variant.

## Project layout

```
index.html            page structure
css/styles.css        design system + layout
js/config.js          wedding details (edit me)
js/guests.js          guest list (edit me)
js/app.js             UI logic
js/lookup.js          phone / ID normalisation
scripts/check.mjs     validates guests + prints personal links
scripts/serve.mjs     local preview server
assets/music.mp3      background track (loops)
```

## Before you go live

- [ ] Real names, parents, venues, times and map links in `js/config.js`
- [ ] `rsvp.whatsapp` / `rsvp.email` / `siteUrl` set
- [ ] Real guest list; `npm run check` passes
- [ ] Open a few personal links on a real phone (iOS Safari + Android Chrome)
- [ ] Confirm you have the rights to the music track
