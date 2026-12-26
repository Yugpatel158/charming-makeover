/**
 * ────────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update the website.
 *  Services, packages, portfolio and FAQs are served by the API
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
      "Dupatta or saree setting",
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
  {
    id: "draping",
    title: "Saree & Dupatta Draping",
    icon: "drape",
    short: "Neat, secure draping in traditional and contemporary styles, pinned to last all day.",
    description:
      "Gujarati, traditional and modern drapes, set neatly and pinned securely so you can move, dance and sit comfortably through every ritual.",
    includes: ["Saree draping", "Lehenga dupatta setting", "Gujarati and contemporary styles"],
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
      "Dupatta / saree setting",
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
      "Draping in the style of your choice",
    ],
  },
];

export const addOns = [
  { title: "Makeup Trial", text: "Try your look before the wedding and finalise every detail." },
  { title: "Family & Guests", text: "Makeup and hair for the bride's family and bridesmaids on the same day." },
  { title: "Second Look", text: "A look change for the reception or another function." },
  { title: "Destination Travel", text: "We travel to your venue anywhere in Gujarat." },
];

export const portfolioCategories = [
  { id: "all", label: "All" },
  { id: "bridal", label: "Bridal" },
  { id: "engagement", label: "Engagement" },
  { id: "reception", label: "Reception" },
  { id: "party", label: "Party" },
  { id: "hair", label: "Hairstyling" },
];

/* Put photos in client/public/images/portfolio/ with these file names.
   size: "tall" = portrait (2 rows), "wide" = landscape (2 columns). */
export const portfolio = [
  { id: 1, src: "/images/portfolio/1.jpg", title: "Bridal Glow", category: "bridal", size: "tall" },
  { id: 2, src: "/images/portfolio/2.jpg", title: "Reception Glam", category: "reception" },
  { id: 3, src: "/images/portfolio/3.jpg", title: "Engagement Look", category: "engagement" },
  { id: 4, src: "/images/portfolio/4.jpg", title: "Traditional Bride", category: "bridal", size: "tall" },
  { id: 5, src: "/images/portfolio/5.jpg", title: "Party Glam", category: "party" },
  { id: 6, src: "/images/portfolio/6.jpg", title: "Bridal Hairstyle", category: "hair" },
  { id: 7, src: "/images/portfolio/7.jpg", title: "Sangeet Night", category: "party", size: "wide" },
  { id: 8, src: "/images/portfolio/8.jpg", title: "Soft Glam", category: "engagement", size: "wide" },
  { id: 9, src: "/images/portfolio/9.jpg", title: "Royal Bride", category: "bridal" },
  { id: 10, src: "/images/portfolio/10.jpg", title: "Evening Elegance", category: "reception" },
  { id: 11, src: "/images/portfolio/11.jpg", title: "Floral Braid", category: "hair" },
  { id: 12, src: "/images/portfolio/12.jpg", title: "Haldi Glow", category: "party" },
];

/*
 * Instagram posts shown on the Home and Portfolio pages (official Instagram embeds).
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
