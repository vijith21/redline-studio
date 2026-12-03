# Redline Studio: Design Agency Website

A multi-page agency website built for the Next.js Developer Internship assignment.

## Tech stack
- Next.js 14 (App Router), React 18, functional components only
- Tailwind CSS 3, `lucide-react` icons
- `next/font` (Sora and Inter), `next/link`
- No UI templates or animation libraries

## Setup
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Deploy: push to GitHub, import the repo on [Vercel](https://vercel.com), and click Deploy.

## Pages
`/` Home (hero, stats, services, portfolio, testimonials, contact) · `/about` · `/services` · `/work` (filterable) · `/contact`

## Structure
```
app/          routes, layout, global CSS, per-page SEO metadata
components/   Navbar, Hero, Services, Portfolio, ContactForm, ContactSection, Reveal, ...
data/site.js  all copy, services, projects, team (edit content here)
```

## Theme
Black `#000000`, Crimson Red `#E61E32`, Pure White `#FFFFFF`, Steel Grey `#B3B3B3`, configured in `tailwind.config.js`.

## Features
- Responsive layout with mobile menu
- Staggered hero entrance, scroll-reveal sections, marquee, hover effects on cards, buttons and links
- Filterable portfolio, form validation with success message
- SEO metadata per page, semantic HTML, visible focus states
- `prefers-reduced-motion` respected

## Assumptions
- Project thumbnails are CSS gradients (no stock photos); swap in `next/image` when real images are available.
- The contact form validates on the client only; connect an API route or email service to send messages.
- Names, numbers and testimonials are placeholder content.
