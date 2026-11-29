# DESIGN.md — Jelajah Lampung

Direction for this build. The palette and typefaces come from the brief; every other
decision below carries the one-line reason it needs to stay.

## Product architecture

Explore Lampung is a feature-based tourism platform, not a long single-page catalogue.
The primary destinations are separate pages: Home, Explore, Plan, Passport, and Local.
On phones, the five destinations stay available in a fixed bottom navigation with safe-area
space reserved below the content. Destination guides remain individual static pages.

The homepage opens with the existing Lampung opening video, then focuses on a destination
search, four feature links, one featured place, and a short set of recommendations. It does
not repeat the full destination, culture, event, and business catalogues.

Lampung Journey Lab stores editable trip drafts in local storage. Its matching uses
interest, duration, and selected destinations only. Distance, travel time, route order,
price, booking, and transport availability are not verified; the interface says so beside
the recommendations. Print / Save PDF uses the browser print dialog.

Lampung Travel Passport stores visit dates, notes, and optional small photos in the
visitor's browser. Entries are personal and unverified. Local Connect uses existing product
facts as category examples, not as seller listings. Business names, contacts, prices, and
reviews remain absent until reliable records are supplied.

## Dials

| Dial | Value | Why |
| --- | --- | --- |
| ENERGY | 2 (balanced) | A tourism guide earns trust by showing the place, not by shouting. Photography carries the volume, typography stays confident and quiet. |
| RHYTHM | 3 (varied) | The page moves between an individual-photo destination grid, editorial benefits and travel guidance, a dark local-impact band, and a magazine spread. The sections serve different browsing tasks. |
| MOTION | 2 (masked image entrance, one-time ScrollTrigger reveals, native route transition) | Motion separates editorial chapters and supports navigation. It never pins the page or replaces native scrolling. Reduced-motion preferences skip enhanced animation, and CDN failure leaves all content visible. |

## Palette (2 cores + 1 accent + neutral)

| Token | Value | Reason |
| --- | --- | --- |
| `--ocean` | `#103C52` | Deep sea blue for text and the map/orientation surfaces. Dark enough for 4.5:1 on cream without going pure black. |
| `--forest` | `#315C46` | Used only for the UMKM band. Land produce sits on land colour, so the section change is meaningful and not a background flip. |
| `--gold` | `#E9AD45` | The one accent, taken from tapis gold thread. Reserved for the primary CTA fill, the siger mark, active nav underline, and small structural dashes. |
| `--cream` | `#FAF8F1` | Page base. Paper, not screen white, so photography sits on something warm. |
| `--teal` | `#167D80` | Link and hover tint only. Never used as a fill, so it cannot compete with gold. |

Deliberately absent: glass, glow, neon. Gradients are limited to photo contrast;
editorial surfaces stay flat so photography remains primary.

## Typography

| Role | Face | Reason |
| --- | --- | --- |
| Display | Fraunces | A serif with visible optical character signals heritage and print travel writing. It is not the geometric sans an AI defaults to, and it gives the destination names a voice. |
| Body | Plus Jakarta Sans | The brief suggested it, it is an Indonesian-designed family, and it holds up in long-form destination guidance and the UMKM index. |

Sizes are fluid (`clamp`) so headings never need a per-breakpoint override, and body copy
sits at 17px with 1.65 line height for a phone screen.

## Composition, feature by feature

- **Navigation** — five separate feature routes, with a fixed five-item bottom bar on phones and horizontal navigation on wider screens. Destination guides use the same route set.
- **Opening video** — the existing Lampung opening video plays once inline at its source speed and muted, then a delayed black handoff leads into the homepage. Tapping the video enables sound without pausing or seeking; there is no separate sound button. Reduced-motion preferences skip the intro.
- **Homepage** — editorial hero, featured-place link, destination search, four direct feature links, one featured destination, a short recommendation set, and a concise footer.
- **Explore** — asymmetric destination photography, category/search controls, short experience stories, and destination controls paired with Google Maps for location orientation.
- **Journey Lab** — a photographic introduction leads into a four-step itinerary builder. The result remains editable; route order and travel times are not optimized or verified.
- **Travel Passport** — a textured personal passport, collectible stamps, milestones, and local-only visit records.
- **Local Connect** — a photo-led category directory, not a seller marketplace. Product examples remain clearly labeled until seller records are verified.
- **Destination guides** — one high-priority photograph leads each page, followed by editorial sections for attractions, activities, travel notes, local services, and sources.
- **Footer** — concise navigation to the next useful feature, not a repeat of the entire site map.

## Identity motif

The siger crown (Lampung's provincial symbol) appears twice: the logo mark and a zigzag
stitch rule in the footer. Two appearances keep the symbol recognizable without turning
it into decoration.

## Dose caps held

- Shadow: 2 uses (search dock, sticky header hairline).
- Glass / backdrop blur: 0.
- Glow: 0.
- Pills: filter chips only.
- Radius: 12px on destination cards, 2px on editorial surfaces, 24px on every button including filter controls. Avoid uniform rounded-card grids.

## Deliberately not built

- No testimonials, ratings, or review counts. None exist and none were supplied.
- No statistics band ("120+ destinasi", "10K pengunjung"). R-17 forbids numbers without a
  source, and the brief forbade invented ones.
- No FAQ. Nobody supplied the real questions this page's users ask.
- No fake dates on articles or events. Unverified is printed as unverified.
- No social media links, because no official accounts exist to link to.
- No dark mode toggle. This is a content-first travel guide, so the fixed light theme is the
  deliberate choice; a toggle would mean maintaining two themes with no brand reason.
- No package rates, sample itineraries, or operator names. None have been verified.
- No claims that visitors will see specific wildlife or can enter a conservation facility.
- Anak Krakatau access is not presented as an invitation; the page links to the live MAGMA status source.

## Known gaps

Destination-specific access, transport, facilities, and direct operator contacts remain
unverified where the cited sources do not provide current details. Package offers and
UMKM seller records are not shown until reliable information is available. The embedded
map requires an internet connection; destination controls and the external Google Maps
link remain available if the embed fails.