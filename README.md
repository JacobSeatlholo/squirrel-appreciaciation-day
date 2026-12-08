# 🐿️ Squirrel Appreciation Day 2027 — Event Platform

Static web platform for the **Squirrel Appreciation Day 2027** celebration in Cape Town.

- **Main event:** Saturday, 30 January 2027 · 09:00–18:00 · Iziko Museum, Cape Town (+ awards evening from 19:00)
- **Official launch:** Friday, 29 January 2027 · Gala dinner & awards (R350 pp)
- **Media briefing:** Amazon Skills Centre, late January 2027 (date TBC)

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | The full platform — single page, no build step, inline CSS/JS |
| `assets/hero.jpg` | Hero illustration (AI-generated concept art) |
| `assets/kala.jpg` | KALA robotic-art feature image (AI-generated concept art) |
| `assets/festival.jpg` | Festival atmosphere image (AI-generated concept art) |

## Sections

1. **Hero** — live countdown to 30 January 2027, 09:00 SAST
2. **About** — the day's story and the international origin (21 January, founded by Christy Hargrove, first held 2002)
3. **Programme** — media briefing, gala launch dinner, main day, awards & thanksgiving
4. **Four main focus areas** — Know squirrels · Adopt a holistic lifestyle · Learn AI · AI & creativity (+ the KALA robotic-art feature)
5. **Speakers & partners** — AWS, humanistic art, agriculture & AI, CPUT students, AI Women, wellness sessions (final line-up TBC)
6. **Tickets** — gala dinner R350 · Wellnescape R250 · exhibitor/food stalls R1 000–R1 200 (±180 seats)
7. **Stalls** — call for artists, growers and food-makers
8. **FAQ + Contact** — booking details to be published once confirmed

## Running it

No dependencies and no build step. Either:

```bash
# open directly
xdg-open index.html      # macOS: open index.html

# or serve locally
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploying with GitHub Pages

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` · Folder: `/ (root)` → Save

The site is then served at `https://<owner>.github.io/squirrel-appreciaciation-day/`.

## Content source

Copy, prices, dates and programme items come from the organising team's client
planning meeting (30-01-2027 event plan, four focus areas, KALA principle:
*"Nothing is impossible."*). Booking links and final speaker names are marked
as to-be-confirmed on the page and should be updated when released.

## License

Content © 2027 Squirrel Appreciation Day organising team. Concept art is
AI-generated for this project.
