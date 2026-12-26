PUT INSTAGRAM PHOTOS HERE
=========================

1. Get the photos from the @charming__makeover account. Either:
   - On the phone with the Instagram account: Profile → ☰ → Your activity →
     Download your information → choose "Photos" (or "Media"). Instagram emails
     a link with every post photo at full quality. This is the best option.
   - Or ask the artist to send the original photos on WhatsApp or Google Drive.

2. Copy the photos (JPG, PNG or WEBP) into this folder.

3. Run this in the project folder:

      npm run photos

The photos fill the website in this order:
  1st photo → home page hero
  2nd photo → About photo
  next 12   → Portfolio gallery (1–12)
  next 6    → one per service

To choose exactly where a photo goes, rename it before running:
  hero.jpg            home page hero
  about.jpg           About photo
  portfolio-1.jpg ... portfolio-12.jpg
  service-bridal.jpg, service-engagement-reception.jpg, service-party.jpg,
  service-hd-airbrush.jpg, service-hairstyling.jpg, service-draping.jpg

Best results: use portrait photos with the face clearly visible for the hero,
About and services. iPhone HEIC photos need converting to JPG first (most
phones do this automatically when sharing).

Portfolio titles and categories are set in server/src/data/content.js.
