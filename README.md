# WOSOL UHNW Luxury Access Directory

**Type:** Internal Strategic Research Hub  
**Classification:** Confidential · Internal Use Only  
**Version:** 1.0 · May 2026  
**Project:** WOSOL Concierge — Partnership Mapping & Membership Development

---

## Overview

A dark executive research hub profiling 45 global companies providing ultra-luxury services to HNW and UHNW clients — covering private aviation, superyachts, luxury concierge, bespoke travel, private clubs, and GCC-specific providers.

Built to inform WOSOL's:
- Membership architecture (Premier / Black / Imperial)
- Partnership mapping and vendor selection
- WOSOL Journeys sub-brand positioning
- Service design and UHNW client intelligence

---

## Files

```
wosol-uhnw-luxury-access-directory/
├── index.html     ← Main HTML (all sections + structure)
├── style.css      ← Dark luxury theme (all styles)
├── script.js      ← Company dataset + all interactivity
└── README.md      ← This file
```

---

## How to Open Locally

1. Download / extract all files into one folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
3. No server, no build step, no dependencies required
4. Google Fonts loads via CDN — internet connection needed for fonts only

---

## Sections

| # | Section | Description |
|---|---------|-------------|
| 01 | Executive Summary | Why this directory exists and what it aims to answer |
| 02 | Company Directory | 45 companies with filter, search, and modal details |
| 03 | Comparison Table | Sortable side-by-side matrix of all companies |
| 04 | Strategic Patterns | 9 patterns common to all leading UHNW luxury firms |
| 05 | WOSOL Insights | 9 structural opportunities specific to WOSOL |
| 06 | Service Map | Global service categories mapped to WOSOL tiers |
| 07 | Membership Implications | How research informs Premier / Black / Imperial / Journeys |
| 08 | Research Sources | Collapsible reference library by category |
| — | Disclaimer | Research integrity note |

---

## How to Add a Company

Open `script.js` and add an entry to the `COMPANIES` array:

```javascript
{
  id: 46,                           // next sequential number
  name: 'Company Name',
  category: 'jets',                 // jets | yachts | concierge | travel | clubs | gcc
  categoryLabel: 'Private Aviation',
  region: 'Country / Region',
  hq: 'City, Country',
  website: 'https://www.example.com',
  services: ['Service 1', 'Service 2'],
  target: 'Target client description',
  membership: 'Membership model description',
  positioning: 'How they position themselves in the market',
  wosolRelevance: 'High — brief reason',
  wosolLesson: 'Strategic lesson for WOSOL',
  summary: 'Full company summary (2-4 sentences)',
  segment: ['UHNW', 'GCC'],
  source: 'https://www.example.com'
}
```

Then update `buildCounts()` is called automatically on page load.

---

## Category Keys

| Key | Label |
|-----|-------|
| `jets` | Private Aviation |
| `yachts` | Superyacht Services |
| `concierge` | Luxury Concierge |
| `travel` | Bespoke Travel |
| `clubs` | Private Members Club |
| `gcc` | GCC / Saudi Relevant |

---

## Technical Notes

- **Zero external dependencies** (except Google Fonts CDN)
- **No build step** — open index.html directly
- **No React / Tailwind / Bootstrap**
- Pure HTML5 + CSS3 + Vanilla JavaScript (ES6+)
- Fully responsive: 320px → 1920px+
- Print-friendly CSS included
- All data in `script.js` — easy to update

---

## Design Reference

Visual style matches WOSOL Strategy Hub:
- Background: `#05070D` (near-black)
- Gold accent: `#C8A96A`
- Champagne text: `#E8DCC2`
- Border: `rgba(200,169,106,0.18)`
- Fonts: IBM Plex Sans + Poppins

---

**WOSOL Concierge · Internal Research · Confidential · 2026**  
*Not for external distribution.*
