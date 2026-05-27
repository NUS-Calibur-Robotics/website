# NUS Calibur Robotics Website

Initial Astro foundation for the NUS Calibur Robotics website.

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- Netlify
- Decap CMS planned later

## Run Locally

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Astro serves the site at `http://localhost:4321` by default.

## Build

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Netlify Settings

Use these Netlify build settings:

- Build command: `npm run build`
- Publish directory: `dist`

These settings are also recorded in `netlify.toml`.

## Current Routes

- `/`
- `/en`
- `/zh`
- `/en/events`
- `/zh/events`
- `/en/technology`
- `/zh/technology`
- `/en/about`
- `/zh/about`
- `/en/join-us`
- `/zh/join-us`
- `/en/sponsorship`
- `/zh/sponsorship`
- `/en/faqs`
- `/zh/faqs`

The root route currently redirects and links to `/en`.

## Content

This foundation intentionally uses only neutral placeholder text. Decap CMS and bilingual content collections will be added in a later step.
