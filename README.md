# Explore Lampung

A static, mobile-first tourism guide. The homepage links to focused destination search, itinerary planning, a personal travel passport, and local product categories.

## Run locally

There is no package build step. From the project root, start a static server:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`. Feature routes are `/explore/`, `/plan/`, `/passport/`, and `/local/`. Destination guides remain individual pages under `/destinations/`.

The GitHub Pages workflow publishes all five feature routes and destination guides. The configured hosting address is [Explore Lampung on GitHub Pages](https://amricoguteres-tech.github.io/jelajah-lampung/).

## Features

- Explore searches and filters the destination data in `assets/js/destination-data.js`. Existing destination guides remain the source for travel context and access notes.
- Lampung Journey Lab groups destinations by selected interest and trip length. It does not calculate distances, travel time, prices, opening hours, or transport availability. Use its map links for orientation and confirm current details locally.
- Journey drafts and passport records use browser `localStorage`. They are personal to the current browser and are not synced to an account.
- Sharing an itinerary encodes its stops and notes into the page URL. Sharing a local `file:` URL will not work for other people; use the hosted site URL.
- Print / Save PDF opens the browser print dialog.
- Local Connect shows verified-source product categories only. No seller profiles, contacts, prices, reviews, or booking availability have been supplied.
- Explore provides destination controls alongside Google Maps for location orientation. The map embed requires an internet connection.
- GSAP ScrollTrigger adds one-time editorial reveals, and supported browsers use native cross-page View Transitions. Both fall back to visible content and normal navigation when unavailable; reduced-motion preferences skip enhanced animation.

## Media and data

The existing opening video and destination photographs remain in `assets/`. Photo credits and source notes are in `assets/img/CREDITS.md`. Do not add business identities, prices, ratings, or access claims without a reliable source.