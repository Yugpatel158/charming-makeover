# Charming Makeover: Website

A premium website for **Charming Makeover**, a bridal and party makeup artist in Ahmedabad, Himmatnagar and across Gujarat.
Built with **React (Vite)** on the front end and an **Express.js** API on the back end.

## Project structure

```
charming-makeover/
├── client/                   React website (Vite)
│   ├── index.html            HTML shell, fonts, SEO data
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/           Site photos: gallery/, services/, hero-spotlight.jpg, about.jpg
│   ├── src/
│   │   ├── main.jsx          App bootstrap
│   │   ├── App.jsx           Routes (pages are code-split)
│   │   ├── components/       Layout (header, footer), UI kit, icons, lightbox, reveal, Instagram feed
│   │   ├── hooks/            useApi (data fetching), usePageMeta (title and description)
│   │   ├── data/site.js      Copy of server/src/data/site.js (synced automatically, don't edit)
│   │   ├── lib/              API client, form validators, smooth scroll
│   │   ├── pages/            One file per page
│   │   └── styles/           global.css (theme, layout), pages.css (page styles)
│   └── vite.config.js
├── server/                   Express API
│   ├── .env.example          Settings template (copy to .env)
│   └── src/
│       ├── index.js          Server entry: listens locally, exported as the Vercel function
│       ├── app.js            Express app: security, rate limits, routes
│       ├── config.js         Reads environment variables
│       ├── data/content.js   Site content: services, packages, gallery, FAQs
│       ├── data/site.js      Contact details: phones, WhatsApp, Instagram, areas
│       ├── lib/              store (Redis or JSON files), mailer (Gmail), validation
│       ├── middleware/       Admin auth, errors, anti-spam
│       └── routes/           content, forms (contact, booking, reviews), admin
├── scripts/
│   └── import-photos.mjs     `npm run photos`: crops and places photos into client/public/images
├── instagram-photos/         Drop photos here, then run `npm run photos`
├── api/index.js              Vercel function entry (exports the Express app)
├── vercel.json               Vercel build, routing and security headers
└── package.json              Root scripts (dev, build, start, photos)
```

## Quick start

```bash
npm run install:all     # installs root, server and client packages
npm run dev             # API on http://localhost:5000, website on http://localhost:5173
```

Open http://localhost:5173.

## Production

```bash
npm run build           # builds the React app into client/dist
npm start               # Express serves the API and the built site on one port (default 5000)
```

On another Node host (Render, Railway, a VPS), set the variables from `server/.env.example` and `NODE_ENV=production`.

## Deploy on Vercel

The repo deploys as one standard Vercel project (`vercel.json`):

- The React site (`client/`) is built with Vite and served as static files from `client/dist`, with an
  SPA fallback to `index.html`.
- The Express API runs as one serverless function, `api/index.js`, which exports the app from
  `server/src/index.js`. Every `/api/*` request is routed to it.

The browser calls `/api/...` on the same domain. Vercel's free Hobby plan is enough for this site.

1. **Import the repo** at vercel.com → *Add New → Project* → pick `charming-makeover`. Keep the defaults
   (Root Directory `./`): the build and routing settings come from `vercel.json`.
2. **Email (contact & booking forms → charmingmakeover01@gmail.com)**
   - Sign in to the Gmail account → Google Account → *Security* → turn on **2-Step Verification**.
   - Then open *Security → App passwords* (or https://myaccount.google.com/apppasswords), create one named
     "Website" and copy the 16-letter password.
3. **Storage (keeps bookings, messages and reviews safe)**: in the Vercel project → *Storage* (or *Marketplace*)
   → add **Upstash for Redis** (free plan) and connect it to the project. It adds `UPSTASH_REDIS_REST_URL` /
   `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) automatically.
4. **Environment variables** (*Settings → Environment Variables*, for Production):

   | Name | Value |
   |---|---|
   | `SMTP_USER` | `charmingmakeover01@gmail.com` |
   | `SMTP_PASS` | the 16-letter app password (spaces are fine) |
   | `MAIL_TO` | `charmingmakeover01@gmail.com` (the inbox that receives enquiries) |
   | `ADMIN_TOKEN` | a long random secret for `/admin` |

5. **Redeploy** (*Deployments → ⋯ → Redeploy*) so the new variables take effect.
6. **Check**: open `https://<your-site>/api/health`. It should show `"storage":"redis","email":true`. Then send
   a test message from the Contact page and look for it in the Gmail inbox.

Every push to `main` redeploys automatically. To use your own domain: *Settings → Domains*.

How delivery works: on submit, the contact and booking forms open WhatsApp straight away with the enquiry already
written to the studio's number (`whatsapp` in `server/src/data/site.js`), so the visitor only taps Send. In the
background the enquiry is also saved for the admin page, and emailed to the studio when email is set up.

## Pages

| Route        | Page                                                          |
|--------------|---------------------------------------------------------------|
| `/`          | Home: hero, services, bridal journey, gallery preview, areas served |
| `/about`     | Story, philosophy, what to expect                             |
| `/services`  | All services with details, from the API                       |
| `/bridal`    | Bridal packages, add-ons, timeline, bride's checklist         |
| `/gallery`   | All photos in a masonry grid with lightbox (`/portfolio` redirects here) |
| `/reviews`   | Approved reviews and a "leave a review" form                  |
| `/faq`       | FAQs by category                                              |
| `/contact`   | Contact cards and message form, sent on WhatsApp              |
| `/book`      | Appointment request form, sent to the studio on WhatsApp      |
| `/privacy`   | Privacy policy                                                |
| `/admin`     | Studio dashboard: bookings, messages, review approval         |

## API (Express)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/site` | Contact details |
| GET | `/api/services` (`?featured=true`) | Services |
| GET | `/api/services/:id` | One service |
| GET | `/api/packages` | Bridal packages and add-ons |
| GET | `/api/gallery` (`?limit=`) | Gallery photos |
| GET | `/api/contact/subjects` | Subjects for the contact form dropdown |
| GET | `/api/instagram` | Instagram post links for embeds |
| GET | `/api/faqs` | FAQs |
| GET | `/api/reviews` | Approved reviews and average rating |
| POST | `/api/bookings` | New appointment request (also emailed); returns a reference and WhatsApp link |
| POST | `/api/contact` | New contact message (also emailed to the studio) |
| POST | `/api/reviews` | New review (stays hidden until approved) |
| * | `/api/admin/...` | Bookings, messages, reviews management (needs `Authorization: Bearer <ADMIN_TOKEN>`) |

Forms are validated on the server, rate-limited (10 per 15 minutes per IP) and protected by a hidden anti-spam field.
Submissions are stored in Upstash Redis when it is configured (Vercel), otherwise as JSON in `server/storage/` (created automatically). The store is a single module (`server/src/lib/store.js`), so you can swap in another database later.

## Editing content

- **Services, packages, gallery, FAQs:** `server/src/data/content.js`
- **Phone numbers, WhatsApp, Instagram, areas:** `server/src/data/site.js` (the client copy updates itself on the next build or dev run)
- **Photos:** put the photos (for example saved from Instagram) in `instagram-photos/` and run `npm run photos`. They are smart-cropped, compressed and placed into `client/public/images/`. See `instagram-photos/README.txt` for how to choose which photo goes where.
- **Instagram posts:** paste post or reel links into `instagramPosts` in `server/src/data/content.js`.
  On Instagram, open a post, tap ••• and choose "Copy link". The posts appear as official Instagram embeds on the Home and Gallery pages.
- **Colours and fonts:** `client/src/styles/global.css` (`:root` variables)

## Admin dashboard

Visit `/admin` and enter the `ADMIN_TOKEN` from `server/.env`. A random token was generated for local use.
Use a different long random token in production.
