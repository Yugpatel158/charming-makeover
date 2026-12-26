/**
 * ────────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update the website.
 *  Services, packages, gallery and FAQs are served by the API
 *  and shown on the React pages automatically.
 *
 *  NOTE: Services, package contents and FAQ answers are a starting
 *  draft. Confirm each item with the artist before going live.
 * ────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Charming Makeover",
  tagline: "Timeless beauty, artfully crafted.",
  phones: [
    { label: "Call / WhatsApp", display: "+91 6355836461", tel: "+916355836461" },
    { label: "Call", display: "+91 8780156284", tel: "+918780156284" },
  ],
  whatsapp: "916355836461",
  instagram: {
    handle: "@charming__makeover",
    url: "https://www.instagram.com/charming__makeover/",
  },
  areas: ["Ahmedabad", "Himmatnagar", "All of Gujarat"],
  hours: "By appointment",
};

export const services = [
  {
    id: "bridal",
    title: "Bridal Makeup",
    icon: "bridal",
    short:
      "Long-wear, camera-ready bridal looks designed around your outfit, jewellery and skin, from a soft glow to regal traditional.",
    description:
      "Your bridal look is planned with you from the first conversation. We study your outfit, jewellery, skin type and the light at your venue, then design a look that lasts from the pheras to the last photograph.",
    includes: [
      "Skin preparation for a smooth, long-wear base",
      "Eye makeup with lashes",
      "Bridal hairstyling and accessory setting",
      "Look consultation before the day",
    ],
    featured: true,
  },
  {
    id: "engagement-reception",
    title: "Engagement & Reception",
    icon: "rings",
    short: "Elegant evening looks with refined contouring and statement eyes that hold up in every photograph.",
    description:
      "Evening functions call for a look that reads well under stage lights and flash. Think sculpted features, luminous skin and eyes that stand out, balanced so it still feels like you.",
    includes: [
      "Evening-ready base and contouring",
      "Statement or soft-glam eyes",
      "Lashes",
      "Hairstyle to match your outfit",
    ],
    featured: true,
  },
  {
    id: "party",
    title: "Party & Occasion Glam",
    icon: "sparkle",
    short: "Polished looks for sangeet, haldi, festivals and family celebrations, for the bride's family and guests too.",
    description:
      "From haldi brightness to sangeet glamour, we create looks for every function, including group bookings for the bride's family, bridesmaids and guests on the same day.",
    includes: ["Occasion makeup", "Lashes", "Simple hairstyling on request", "Group bookings available"],
    featured: true,
  },
  {
    id: "hd-airbrush",
    title: "HD & Airbrush Makeup",
    icon: "camera",
    short: "Feather-light, even finishes that look natural in person and flawless on high-definition cameras.",
    description:
      "HD and airbrush techniques give a thin, even layer that looks like skin, not makeup. They suit brides with photographers and videographers, and long days in warm weather.",
    includes: ["HD or airbrush base", "Long-wear setting", "Eye and lip makeup", "Lashes"],
    featured: false,
  },
  {
    id: "hairstyling",
    title: "Hairstyling",
    icon: "hair",
    short: "Elegant buns, braids, soft curls and floral styling to finish your look.",
    description:
      "Hair finishes the look. Choose a classic bridal bun, a braid with fresh flowers, open curls or a contemporary updo, styled to hold all day.",
    includes: ["Buns and updos", "Braids and floral styling", "Curls and waves", "Accessory setting"],
    featured: false,
  },
];

export const bridalPackages = [
  {
    id: "classic",
    name: "Classic Bridal",
    subtitle: "Timeless & traditional",
    features: [
      "Skin prep and long-wear base",
      "Traditional bridal eye makeup",
      "Lashes",
      "Bridal hairstyle",
    ],
  },
  {
    id: "hd-signature",
    name: "HD Signature Bridal",
    subtitle: "Most loved",
    highlight: true,
    features: [
      "Everything in Classic",
      "HD products for camera-perfect skin",
      "Detailed contouring and highlighting",
      "Premium lashes",
      "Hairstyle with accessory and flower setting",
    ],
  },
  {
    id: "airbrush-luxe",
    name: "Airbrush Luxe Bridal",
    subtitle: "Feather-light luxury",
    features: [
      "Everything in HD Signature",
      "Airbrush base for a weightless finish",
      "Sweat and humidity resistant",
      "Look consultation before the day",
    ],
  },
];

export const addOns = [
  { title: "Makeup Trial", text: "Try your look before the wedding and finalise every detail." },
  { title: "Family & Guests", text: "Makeup and hair for the bride's family and bridesmaids on the same day." },
  { title: "Second Look", text: "A look change for the reception or another function." },
  { title: "Destination Travel", text: "We travel to your venue anywhere in Gujarat." },
];

/*
 * Gallery page: photos from the Charming Makeover Instagram, in
 * client/public/images/gallery/. w and h are each photo's pixel size, so the
 * masonry layout reserves the right space before the photo loads.
 * To add one: save it as the next number (e.g. gallery/37.jpg) and add a line below.
 */
export const gallery = [
  { id: 1, src: "/images/gallery/1.jpg", title: "Golden Glitter Glam", w: 584, h: 784 },
  { id: 10, src: "/images/gallery/10.jpg", title: "Regal Lehenga Glam", w: 595, h: 1596 },
  { id: 11, src: "/images/gallery/11.jpg", title: "Red Editorial Glam", w: 563, h: 1534 },
  { id: 12, src: "/images/gallery/12.jpg", title: "Midnight Couple Glam", w: 595, h: 795 },
  { id: 2, src: "/images/gallery/2.jpg", title: "Red Carpet Ready", w: 438, h: 788 },
  { id: 13, src: "/images/gallery/13.jpg", title: "Pastel Lehenga Look", w: 589, h: 789 },
  { id: 14, src: "/images/gallery/14.jpg", title: "Garden Glow", w: 596, h: 1596 },
  { id: 15, src: "/images/gallery/15.jpg", title: "Couple Shoot Glam", w: 1196, h: 789 },
  { id: 3, src: "/images/gallery/3.jpg", title: "Spotlight Glam", w: 886, h: 787 },
  { id: 16, src: "/images/gallery/16.jpg", title: "Soft Focus Glam", w: 584, h: 784 },
  { id: 17, src: "/images/gallery/17.jpg", title: "Embroidered Elegance", w: 595, h: 795 },
  { id: 18, src: "/images/gallery/18.jpg", title: "Royal Evening Look", w: 595, h: 795 },
  { id: 4, src: "/images/gallery/4.jpg", title: "Embellished Elegance", w: 584, h: 519 },
  { id: 19, src: "/images/gallery/19.jpg", title: "Dewy Eye Makeup", w: 587, h: 392 },
  { id: 20, src: "/images/gallery/20.jpg", title: "Statement Red", w: 563, h: 1534 },
  { id: 21, src: "/images/gallery/21.jpg", title: "Fresh Floral Glam", w: 596, h: 796 },
  { id: 5, src: "/images/gallery/5.jpg", title: "Live on Stage", w: 584, h: 784 },
  { id: 22, src: "/images/gallery/22.jpg", title: "Glowing Smile", w: 584, h: 384 },
  { id: 23, src: "/images/gallery/23.jpg", title: "Window Light Portrait", w: 1196, h: 795 },
  { id: 24, src: "/images/gallery/24.jpg", title: "Wavy Curls & Crystals", w: 589, h: 392 },
  { id: 6, src: "/images/gallery/6.jpg", title: "Concert Night", w: 438, h: 388 },
  { id: 25, src: "/images/gallery/25.jpg", title: "Satin & Shadows", w: 595, h: 795 },
  { id: 26, src: "/images/gallery/26.jpg", title: "Crystal Eye Accents", w: 581, h: 384 },
  { id: 27, src: "/images/gallery/27.jpg", title: "Bridal Lehenga Glow", w: 595, h: 795 },
  { id: 7, src: "/images/gallery/7.jpg", title: "Strike a Pose", w: 438, h: 389 },
  { id: 28, src: "/images/gallery/28.jpg", title: "Braided Waves", w: 589, h: 789 },
  { id: 29, src: "/images/gallery/29.jpg", title: "Pastel Twirl", w: 596, h: 796 },
  { id: 30, src: "/images/gallery/30.jpg", title: "Hand in Hand", w: 595, h: 795 },
  { id: 31, src: "/images/gallery/31.jpg", title: "Shimmer & Smiles", w: 582, h: 384 },
  { id: 32, src: "/images/gallery/32.jpg", title: "Soft Pink Glam", w: 589, h: 392 },
  { id: 33, src: "/images/gallery/33.jpg", title: "Romantic Glam", w: 595, h: 795 },
  { id: 34, src: "/images/gallery/34.jpg", title: "Natural Glow", w: 584, h: 384 },
  { id: 35, src: "/images/gallery/35.jpg", title: "Candid Glow", w: 588, h: 392 },
  { id: 36, src: "/images/gallery/36.jpg", title: "Dreamy Profile", w: 584, h: 784 },
  { id: 37, src: "/images/gallery/37.jpg", title: "Red Gown Portrait", w: 558, h: 789 },
  { id: 38, src: "/images/gallery/38.jpg", title: "Sculpted Red Glam", w: 556, h: 789 },
  { id: 39, src: "/images/gallery/39.jpg", title: "Evening Elegance", w: 595, h: 795 },
];

/*
 * Instagram posts shown on the Home and Gallery pages (official Instagram embeds).
 * To add one: open the post on Instagram → tap ••• → "Copy link", then paste it below.
 * Posts and reels both work. The newest should go first.
 */
export const instagramPosts = [
  // "https://www.instagram.com/p/XXXXXXXXXXX/",
  // "https://www.instagram.com/reel/XXXXXXXXXXX/",
];

export const faqs = [
  {
    category: "Booking",
    items: [
      {
        q: "How early should I book my bridal makeup?",
        a: "As early as you can. Dates in the wedding season fill quickly. Your date is confirmed once it has been reserved with us.",
      },
      {
        q: "How do I book an appointment?",
        a: "Use the Book Appointment page, send us a WhatsApp message, or call either of our numbers. We'll confirm availability and the details with you.",
      },
      {
        q: "Can I book for my family and bridesmaids too?",
        a: "Yes. Tell us how many people need makeup or hair, and we'll plan the timing so everyone is ready on schedule.",
      },
    ],
  },
  {
    category: "Bridal",
    items: [
      {
        q: "Can I have a makeup trial before the wedding?",
        a: "Trials can be arranged on request. Mention it when you enquire and we'll plan a time that suits you.",
      },
      {
        q: "What should I do to prepare my skin?",
        a: "Keep a simple routine: cleanse, moisturise and use sunscreen. Drink plenty of water and avoid trying new facials or treatments in the last week before your wedding.",
      },
      {
        q: "Will my makeup last through the whole day?",
        a: "Bridal looks are built for long wear, with careful skin prep and setting. We'll also guide you on simple touch-ups for a long day.",
      },
    ],
  },
  {
    category: "Products & Skin",
    items: [
      {
        q: "Which products do you use?",
        a: "Professional, skin-friendly makeup chosen for your skin type and tone.",
      },
      {
        q: "I have sensitive skin. Is that okay?",
        a: "Yes. Tell us about any allergies or sensitivities in advance and we'll plan for them.",
      },
    ],
  },
  {
    category: "Travel",
    items: [
      {
        q: "Do you travel outside Ahmedabad and Himmatnagar?",
        a: "Yes. We take weddings and events across Gujarat. Share your venue and date, and we'll confirm availability and travel details.",
      },
      {
        q: "Do you come to the venue or home?",
        a: "Yes, we provide on-location service at your home, venue or hotel.",
      },
    ],
  },
];
