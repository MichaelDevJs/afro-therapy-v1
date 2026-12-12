# XFRORAVE

Public website for XFRORAVE. The API lives in the sibling `AT-Backend` folder.

The public URL stays in `NEXT_PUBLIC_SITE_URL` until a new domain is supplied. The current default is https://afro-therapy.com.

The wordmark and XR symbol are the PNG files in `public/brand`, referenced from `lib/brand.js` and rendered by `BrandLogo`. Do not redraw or stretch them.

## Requirements

- Node.js 22
- The API from `../AT-Backend` if you want the forms to save

## Run the website

```bash
npm install
npm run dev
```

Open http://localhost:3000

Copy `.env.example` to `.env.local` if you need to change the public site URL or the API address. `API_URL` is used by the server to proxy `/api/*` to the Spring Boot app. It is not exposed as a public environment variable.

## Run the API

In `../AT-Backend`:

```bash
mvn spring-boot:run
```

The API listens on http://localhost:8080 and stores submissions in MySQL. Start that database with Docker first. The steps, including the MySQL Workbench connection, are in `../AT-Backend/README.md`.

The private preview desk is http://localhost:3000/admin. The local password is `local-desk` unless you set `ADMIN_PASSWORD`. Do not commit `.env.local` or mail passwords.

## What is included

- Homepage, events, event detail, sounds, community pages, music playlists, DJ sessions, creators, talent, partners, Black-owned brands, about, contact
- Privacy, Impressum and terms, without invented company registration details
- Waitlist, contact and application forms
- Sitemap and robots.txt
- Ticket links stay in `lib/ticketing.js` and only appear when an event has a provider URL

Event copy, including the Berlin 2027 flagship, is edited in `lib/events.js`. Musical communities are edited in `lib/communities.js`. Playlists and DJ sessions are edited in the desk and stored by the API. Keep community ids in `lib/communities.js` aligned with `CommunityCatalog` in the API.

## Xfrizon

Xfrizon was reviewed. It does not expose an Afro Therapy waitlist or enquiry API. Its support contact endpoint is for Xfrizon support mail, so this site does not call it. Forms go to the XFRORAVE API.

## Production

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` and `API_URL` for the real hosts before building. Do not deploy until the Impressum has verified company details and the mail provider is configured. This repository does not deploy itself.

## Checks

```bash
npm run lint
npm run build
```
