# Squirrel Appreciation Day — Cape Town · 29–30 January 2027

Official landing site for Squirrel Appreciation Day 2027: two days of gratitude,
heritage, urban biodiversity, African knowledge systems, community development and
humanistic AI — at the Company's Garden & Iziko Museums, Cape Town.

Presented by Squirrel Bliss Events & MMUSOCRE8 AI Social Enterprise NPC.

## The event

| Gathering | When | Ticket |
| --- | --- | --- |
| Gala Dinner | Friday 29 January 2027, 19h00–23h00 | R550 |
| Family Day | Saturday 30 January 2027, 09h00–18h00 | R300 |
| Awards & Closing | Saturday 30 January 2027, 19h00–23h00 | R350 |
| All-Inclusive Pass | Both days, front to back | R1,000 |

Ticket checkout will open on Quicket; the on-site RSVP form reserves seats in the
meantime and confirms with "Confirmed with your ticket."

## Running locally

No build step, no dependencies — it is a hand-made static site:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Structure

```
index.html            all content and inline SVG squirrel artifacts
assets/css/styles.css the humanistic-AI design system
assets/js/main.js     countdown, scroll reveals, RSVP form
assets/img/           brand emblem, figure plates, artwork
```

## Design notes

- Field-notebook aesthetic: archival plates (fig. 01–05, Plate 00), handwritten
  annotations, typewriter captions, paper grain.
- The SQUIRREL wordmark and framework letters follow the rainbow in sequence;
  the final "L" is magenta — the one that breaks the pattern on purpose.
- Moving squirrel artifacts scamper along the ground lines; reduced-motion
  preferences are respected.

## Deploying (GitHub Pages)

Enable Pages on this repository (Settings → Pages → Deploy from branch → main →
root). The site ships at the repository root, so no build pipeline is needed.

## Contact

team@businesshustle.co.za
