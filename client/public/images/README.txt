PHOTOS FOR THE WEBSITE
======================
Easiest way: put photos in /instagram-photos and run `npm run photos` from the
project folder. It crops, resizes and saves them here with the right names.

Until a photo is added, each slot shows an elegant black-and-gold logo tile.
To add photos by hand, use these exact file names:

  gallery/1.jpg ... 10.jpg    Gallery page (portrait 4:5, about 900 x 1125 px)

  hero-spotlight.jpg          Home page main photo (portrait 4:5, about 800 x 1000 px)
  hero-accent.jpg             Small round close-up beside it (square)
  about.jpg                   About page photo (portrait 4:5, about 900 x 1125 px)
  home-about.jpg              Home page "The Artistry" photo (portrait 4:5)

  portfolio/1.jpg ... 12.jpg  Portfolio page. Titles, categories and tile sizes
                              are set in server/src/data/content.js

  services/bridal.jpg
  services/engagement-reception.jpg
  services/party.jpg          One photo per service (Services page,
  services/hd-airbrush.jpg    about 900 x 990 px)
  services/hairstyling.jpg

Compress images first (for example at squoosh.app), aiming for less than 300 KB each.
