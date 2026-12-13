# Code Blue Academy — academy.codebluebusiness.com

The academy site: a catalogue of courses, a full page for the Medical Content
Creation course, the application form and a small admin dashboard. Separate from the main site in `C:\CB\codeblue`:
its own repo, its own document root on Hostinger.

```
site/     Next.js 14, static export (output: 'export') → the subdomain's public_html
api/      PHP endpoint the public form posts to
admin/    PHP dashboard for reading applications (one admin account)
db/       MySQL schema
```

## Brand

Taken from the academy's own Facebook artwork, sampled from the image files:

| Token | Value | Where it comes from |
|---|---|---|
| `ink` | `#050B1A` | cover background |
| `blue` | `#0224FF` | logo field, electric blue |
| `sky` | `#5B7CFF` | lighter blue for text on dark |
| `flame` | `#E05D27` | the ACADEMY badge orange |
| `paper` | `#F2F4F8` | cool off-white page background |
| `rule` | `#D7DCE6` | hairlines |

Display type is Bebas Neue (matching the main site), Arabic display is Tajawal,
body is Inter, and one italic serif (Newsreader) is used for asides.

Images in `site/public/images`:

- `logo-academy.png` / `-wordmark.png` — white logo for dark backgrounds
- `logo-academy-dark.png` / `-wordmark.png` — navy logo for light backgrounds
- `hero-statue.jpg` — the cover artwork, cropped
- `fb-logo.jpg`, `fb-cover.jpg` — the originals as downloaded

These were lifted from Facebook's compressed copies, so they are only as sharp
as Facebook served them. **Replace them with the original files from whoever
designed the brand before launch**, keeping the same filenames.

`instructor-*.jpg` are the four instructors, cropped 4:5 (1200×1500) from the
studio shoot; the full-size originals are in `../originals/` (not deployed).

Course card thumbnails are not image files: `Courses.tsx` draws them from the
instructor cutouts listed in each course's `thumb` in `course.ts`. The cutouts
(`images/cutout/*.webp`) are WebP copies of the background-free
`instructor-*.png` files, shown whole and never cropped. `tools/cutout.py` is an
automatic backdrop remover kept as a fallback; the PNGs are better.

## Routes

| Route | What it is |
|---|---|
| `/` and `/ar/` | the academy: hero, course catalogue, all instructors, apply |
| `/courses/medical-content-creation/` (+ `/ar/...`) | the full course page |

Adding a course means adding an entry to `courses` in
`site/app/content/course.ts`. A course with `href: null` shows as a card that
points at the form; give it an `href` and a route when it earns a full page.

## Content

All copy, both languages, lives in `site/app/content/course.ts`. The Medical
Content Creation curriculum, instructors, assignments and session hours come
from `Medical Content Creation Course.pdf`. The AI PowerPoint Creation course
and the instructor photos were taken from the academy's own Facebook posts, so
the detail there is thin — session count, length, price and how it is delivered
are all still unknown.

Still missing, and marked as such on the page: price, start date, schedule and
seat count for the live course; everything beyond a blurb for the recorded one.

## Running it

```
cd site
npm install
npm run dev      # http://localhost:3100
npm run build    # writes site/out/
```

Stop the dev server before building — they share `.next` and the build will
break a running dev server.

## Applying

Applications go through WhatsApp (+20 15 15890063), not a form. Every apply
button opens `wa.me` with a first message naming the course; the number and the
link builder are in `site/app/content/whatsapp.tsx`. The site no longer posts
to the backend below — it is kept in case a form comes back.

## Backend

`api/apply.php` takes the form post, validates, writes to MySQL and optionally
emails a notification. No login for applicants. Spam defences: a honeypot field,
a minimum fill time, and a per-IP hourly limit.

`admin/` is a PHP-session login (one account, bcrypt, CSRF on writes) with a
list, filters, a detail view with status and notes, and CSV export.

Setup on the server, when you get to deployment:

1. Create the subdomain in hPanel, and a MySQL database and user.
2. Import `db/schema.sql` in phpMyAdmin.
3. Copy `api/config.example.php` to `api/config.php` on the server and fill it
   in. It is git-ignored and `.htaccess` blocks it from being served.
4. Open `admin/create-admin.php?user=...&pass=...` once, run the SQL it prints,
   then **delete that file from the server**.
5. Upload `site/out/` to the document root, with `api/` and `admin/` beside it.

Needs PHP 8.1 or newer (the code uses the `never` return type).
