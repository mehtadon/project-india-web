# Vote where you live

A Project India web app. It helps people move their vote to where they live, and gives each area one place to raise concerns and ideas together.

Built with Rails 8, React 19 (through Inertia.js), Tailwind CSS 4 and MySQL. The earlier static site is kept on the `archive/static-site` branch.

## Run it on your computer

You need Ruby (see `.ruby-version`), Node 22 or later, and Docker.

```sh
bundle install
npm install
docker compose up -d --wait
bin/rails db:prepare
bin/dev
```

Open http://localhost:3000. Emails aren't sent in development. They're saved in `tmp/mails`.

To make an account an admin, sign up first, then run:

```sh
bin/rails admin:grant EMAIL=you@example.com
```

The admin page is at `/admin`.

To explore with made-up people, a manifesto, candidates and events, run `bin/rails sample:load`. It prints which accounts you can sign in with.

## Check your changes

```sh
bin/rails test
npm run lint
bin/rubocop
bin/brakeman
```

## Add a thought

Add a `.md` file to `content/thoughts/`. The file name becomes the web address.

```md
---
title: Your title
description: One line for the list.
image: /thoughts/your-image.jpg
date: 2026-12-30
---

Your text here.
```

You can use paragraphs, `## headings`, `- lists`, `1. lists`, `**bold**` and `*italic*`. Put images in `public/thoughts/`.

## Places and wards

`db/data/places.csv` lists the states and cities. `db/data/wards.csv` lists each city's wards, and people choose their ward from it when they sign up. Both are added by `bin/rails db:seed`, and again by `bin/rails places:import` after you change them.

The wards were taken on 31 December 2026 from:

- the [Local Government Directory](https://lgdirectory.gov.in/downloadDirectory.do), one state at a time, using "Download All Entities of State" with "Urban Local Body of a State", "Wards of Urban local bodies" and "Xls Report" ticked;
- for Delhi, whose list there still has the three corporations merged in 2022, the [State Election Commission's ward summary](https://sec.delhi.gov.in/sites/default/files/SCERT/circulars-orders/wardwise_population_summary.pdf).

A ward with only a number in the source is called "Ward 12". Hyderabad has no wards yet, because the directory only has Greater Hyderabad's wards from before it was split into Hyderabad, Cyberabad and Malkajgiri. In a city with no wards, people type their area and an admin approves it.

## Put it online

`Dockerfile` builds the production app, which listens on `PORT` (3000 unless set). It creates or updates the database tables when it starts.

| Setting | What it is |
|---|---|
| `SECRET_KEY_BASE` | A long secret. Make one with `bin/rails secret` |
| `DATABASE_URL` | `mysql2://user:password@host:port/database?ssl_mode=verify_identity&sslca=/etc/ssl/certs/ca-certificates.crt` |
| `APP_HOST` | The site's domain, used for links in emails |
| `MAIL_FROM` | The sender, for example `Vote where you live <hello@example.com>` |
| `SMTP_ADDRESS`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD` | From your email service |
| `FEATURE_<NAME>` | Optional. `on` or `off` overrides `config/features.yml` for one feature. Email is off in production until `FEATURE_EMAIL=on` is set, and until then emails are only logged |
| `SKIP_DB_PREPARE` | Optional. `1` skips the database step at startup |

While email is off, `SECRET_KEY_BASE` and `DATABASE_URL` are all the app needs. `APP_HOST`, `MAIL_FROM` and the `SMTP_` settings are needed once email is on.

### On Vercel

`vercel.json` tells Vercel to build the `Dockerfile` and run it in Singapore (`sin1`), next to the TiDB Cloud database, which has no Mumbai region. Every push to `main` updates the live site, and every pull request gets a preview link.

Add the settings above in the Vercel project under Settings > Environment Variables, plus `PORT` set to `3000`. Mark the ones with passwords or secrets as Sensitive. Production and Preview both run as production, so give previews their own database, so that testing never touches real people's data.
