# Vote where you live (Project India)

A web app that helps people vote where they live and raise their area's concerns together. It is generic and meant for all of India: never hardcode a city, ward or election.

## Stack

- Rails 8.1 and MySQL, with React 19 pages served through Inertia.js (no separate API)
- Tailwind CSS v4 through Vite (no `tailwind.config.js`)
- Minitest

The old static site is on the `archive/static-site` branch.

## Commands

- `bin/dev`: start MySQL, Rails and Vite
- `bin/rails test`, `npm run lint`, `bin/rubocop`, `bin/brakeman`: checks
- `bin/rails admin:grant EMAIL=...`: make an account an admin
- `bin/rails sample:load`: add made-up people, a manifesto, candidates and events to a development database

## Where things are

```
app/controllers/          One controller per resource. Pages render with `render inertia: "Page", props:`
app/controllers/concerns/props.rb   Turns records into props. Never put an email, a help request or volunteers' names in public props
app/models/
app/frontend/pages/       One file per page, named as in `render inertia:`
app/frontend/components/  Shared components, listed in docs/design.md
app/frontend/locales/en.json   All text shown on pages, read with t("path.to.text")
config/locales/en.yml     Messages sent by the server
content/thoughts/         Blog posts, called "Thoughts" on the site
```

## How it works

- Places form a tree: state > city > area. States are seeded. People add missing cities and areas while signing up, and an admin approves, renames or merges them.
- Each person belongs to one area. They post and support ideas only there, and can comment anywhere. Moving withdraws support given in the old area.
- Posting needs a verified email. `verification_level` leaves room for phone and identity checks later.
- Coordinators look after the area they live in, admins look after all of them (`User#manages?`). They publish the manifesto, check candidates and events, and hide reported posts at `/places/:id/manage`. Candidates can't be coordinators or admins.
- A manifesto is a copy of the most supported ideas, always ordered by support. A new version keeps each idea's status and updates.
- Candidates answer each point. Once elected, their earlier answers can't change.
- Events belong to the organiser's area and are listed after a check. Anyone with a verified email can volunteer.
- Areas waiting for approval are visible only to their residents and admins.

## Conventions

- Text goes in the locale files, not in components.
- Build pages only from the shared components in `docs/design.md`. Read it before any change to a page. `npm run lint` fails when a page styles its own text, boxes or buttons.
- Every component needs light and `dark:` styles, and must work from 320px wide.
- Gray palette only: no accent colours or gradients without approval.
- Keep it neutral: no party names in the app's own text, and the same treatment for every candidate.
- Never ask for or store Aadhaar numbers, voter ID numbers or documents.
- All voting guidance lives in the app. The only outside link is the official site where people must submit the form themselves.
- Prefer free services, and mention anything that would cost money.
