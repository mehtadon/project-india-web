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
- `bin/rails places:import [FILE=...] [DRY_RUN=1]`: add the states, cities and wards in `db/data/places.csv` and `db/data/wards.csv`, or in another CSV. `bin/rails db:seed` runs it too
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
db/data/places.csv        States and cities to import. A city is a municipal corporation, or a capital that isn't one
db/data/wards.csv         Each city's wards, from the Local Government Directory (lgdirectory.gov.in) and, for Delhi, its State Election Commission
```

## How it works

- Places form a tree: state > city > area. States and cities are imported from `db/data/places.csv`, and each city's wards from `db/data/wards.csv`. Wards without a name in the source are called "Ward 12". People choose their ward from the list. They type a city only when it isn't listed, and an area only in a city with no areas listed, and an admin approves, renames or merges what they typed.
- Each person belongs to one area. They post and vote on ideas only there, and can comment anywhere. Moving withdraws votes given in the old area.
- A post is an idea that makes the area better, never a "complaint". Each person has one vote, for or against, changed only through `Idea#vote!`. Votes count once the email is verified. Visitors can vote first and sign up after (`PendingVote`).
- An idea's phase is `open`, `taken_up`, `filed`, `in_progress`, `done`, `stuck` or `declined`. People move it by hand, never the app, by adding an `IdeaStep` with an optional story. `stuck` and `declined` need a reason.
- Collaborators work on the ideas they were added to (`User#works_on?`). Coordinators add them. Candidates can't be collaborators.
- Photos and letters are in `StoredFile`. Letters are only for people who work on that idea: never put one in public props.
- Posting needs a verified email. `verification_level` leaves room for phone and identity checks later.
- Coordinators look after the area they live in, admins look after all of them (`User#manages?`). They publish the manifesto, check candidates and events, and hide reported posts at `/places/:id/manage`. Candidates can't be coordinators or admins.
- A manifesto is a copy of the unfinished ideas people want most, always ordered by votes for minus votes against. A new version keeps each idea's status and updates.
- Candidates answer each point. Once elected, their earlier answers can't change.
- Events belong to the organiser's area and are listed after a check. Anyone with a verified email can volunteer.
- Areas waiting for approval are visible only to their residents and admins.

## Conventions

- Text goes in the locale files, not in components.
- Build pages only from the shared components in `docs/design.md`. Read it before any change to a page. `npm run lint` fails when a page styles its own text, boxes or buttons.
- Every component must work in light and dark, and from 320px wide. The colour tokens in `app/frontend/entrypoints/application.css` switch with the `dark` class by themselves, so use them rather than `dark:` classes.
- Grays plus three colours, each with one job (values in `docs/design.md`). Ink violet, the colour of the ink put on a voter's finger, is for a screen's one main action, the person's own vote and an idea's progress. Red is for errors and for deleting or removing. Amber is for warnings and things waiting for a check. Never use a colour for a candidate or party, and add no other colours or gradients without approval.
- Keep it neutral: no party names in the app's own text, and the same treatment for every candidate.
- Whether someone is registered to vote where they live is private. Show totals only, and none for fewer than 5 people.
- Never ask for or store Aadhaar numbers, voter ID numbers or documents.
- All voting guidance lives in the app. The only outside links are the Election Commission's voter website and its ECINET app, where people apply themselves (`app/frontend/config.js`).
- Prefer free services, and mention anything that would cost money.
- A feature can be switched off in code: check it with `Feature.enabled?(:name)`. Features are on unless `config/features.yml` turns them off for the environment, and `FEATURE_<NAME>=on` or `off` overrides that file. Email is off in production for now: `ApplicationMailer` logs each email instead of sending it.
