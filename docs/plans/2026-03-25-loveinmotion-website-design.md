# Love in Motion — Website Design Plan

## Project Overview
Website for "Love in Motion" — a Kundalini meditation workshop in Berlin by Sushanti.
Active meditation centered on the spine and seven chakras, using movement, mantras, sounds, and breathwork.

**Tech Stack:** Directus CMS + PostgreSQL + Redis + React (Vite/TypeScript) — all Docker

## Design System: Erdig-Warm (Earthy-Warm)

Base: Awwwards Vibrant Wellness aesthetic (Inter Tight, minimalist grid, modern transitions)
Adapted with warm earth tones for spiritual/wellness identity.

### Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-accent` | `#FA5D29` | CTAs, highlights |
| `--color-terracotta` | `#C4654A` | Secondary accent |
| `--color-sand` | `#E8DCC8` | Warm backgrounds |
| `--color-olive` | `#6B7A5E` | Nature accent |
| `--color-warm-cream` | `#F5F0E8` | Base background (replaces #F8F8F8) |
| `--color-earth-dark` | `#2A2118` | Dark tone (replaces #222) |

### Typography
- Font: Inter Tight (variable, 100-900)
- Hero: clamp(48px, 8vw, 120px), weight 800
- Headings: weight 700, letter-spacing -0.02em

### Hero Style
Typography-centered. Large statement text ("Awaken. Move. Love.") on warm-cream background. Minimal, modern, no hero image.

## Pages & Routes

| Page | Route | Content |
|------|-------|---------|
| Home | `/` | Typo-Hero → About-Teaser → 3 Next Events → Chakra-Teaser → Quote |
| About | `/about` | About Sushanti, Philosophy, What is Kundalini, What to expect |
| Events | `/events` | All events list, filter Regular/Extended, date badges |
| Chakras | `/chakras` | 7-card grid, each in chakra color, click → detail |
| Contact | `/contact` | Address (Hasenheide 9), map, donation info, social links |

## Components

- `Navbar` — Logo + 5 links, sticky, glassmorphism backdrop
- `Footer` — Social links, address, copyright
- `EventCard` — Date badge, title, type label, location
- `ChakraCard` — Colored background, symbol, name, short description
- `QuoteBlock` — Large quote, author, decorative quotation marks
- `SectionHeader` — Reusable label + title + subtitle

## Directus Collections

### events
- title (string)
- date (date)
- time (string)
- location (string)
- type (string: regular | extended)
- description (text)
- image (file)

### chakras
- name (string)
- number (integer, 1-7)
- color (string, hex)
- body_position (string)
- description (text)
- sanskrit_name (string)

### quotes
- text (text)
- author (string)
- source (string)

### pages
- slug (string)
- title (string)
- body (WYSIWYG)
- meta_description (string)

### infos
- key (string)
- value (string)
- Keys: address, email, instagram, donation_amount, session_time, phone

## Demo Content

- 6 Events (3 Regular Tuesday sessions, 3 Extended with Sound Exploration)
- 7 Chakras (complete series with colors, positions, descriptions)
- 5 Quotes (Osho, Jodorowsky, spiritual teachers)
- 2 Pages (about, contact)
- 6 Infos entries

## Seeding Strategy
Script `seed.ts` runs against Directus REST API after `docker compose up`.
Creates collections via Directus schema API, then inserts demo data.
