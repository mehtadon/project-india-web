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

## Put it online

`Dockerfile` builds the production app, which listens on `PORT` (3000 unless set). It creates or updates the database tables when it starts.

| Setting | What it is |
|---|---|
| `SECRET_KEY_BASE` | A long secret. Make one with `bin/rails secret` |
| `DATABASE_URL` | `mysql2://user:password@host:port/database?ssl_mode=verify_identity&sslca=/etc/ssl/certs/ca-certificates.crt` |
| `APP_HOST` | The site's domain, used for links in emails |
| `MAIL_FROM` | The sender, for example `Vote where you live <hello@example.com>` |
| `SMTP_ADDRESS`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD` | From your email service |
