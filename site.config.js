// ============================================================
//  SITE CONFIG — the only file you edit for a new client.
//  Change the values below, replace photos in /public/img,
//  run `npm run build`, deploy. Done.
// ============================================================

export default {
  // ---- Brand ----
  shopName: "Lumière Opticals",
  tagline: "See the world, beautifully.",
  logoMark: "◐", // small glyph shown next to the shop name in the navbar

  // ---- Theme: "luxe" | "ivory" | "ocean" | "emerald" ----
  theme: "luxe",
  // Show the floating theme picker (great for demos — hide for client delivery)
  showThemeSwitcher: true,

  // ---- Contact (WhatsApp number in international format) ----
  whatsapp: "+91 98765 43210",
  phone: "+91 98765 43210",
  email: "hello@lumiereopticals.in",
  address: "Shop 12, MG Road, Indore, Madhya Pradesh 452001",
  mapUrl: "https://maps.google.com/?q=MG+Road+Indore",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.03!2d75.857!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEwLjYiTiA3NcKwNTEnMjUuMiJF!5e0!3m2!1sen!2sin!4v1700000000000",

  hours: [
    { day: "Mon – Sat", time: "10:00 AM – 9:00 PM" },
    { day: "Sunday", time: "11:00 AM – 7:00 PM" },
  ],

  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },

  // ---- Hero ----
  hero: {
    eyebrow: "Premium Eyewear Studio",
    headlineLines: ["See the", "world in", "style."],
    sub: "Designer frames, precision lenses and eye care that treats your eyes like the masterpiece they are.",
    cta: "Explore Collection",
    heroImage: "img/hero.jpg",
  },

  // ---- Pinned scroll story (3 beats) ----
  story: {
    image: "img/story.jpg",
    beats: [
      {
        kicker: "01 — Craft",
        title: "Precision lenses",
        text: "Zeiss-grade optics, cut and fitted to a tenth of a millimetre.",
      },
      {
        kicker: "02 — Design",
        title: "Designer frames",
        text: "Hand-picked collections from ateliers across the world.",
      },
      {
        kicker: "03 — Care",
        title: "A perfect fit",
        text: "Free adjustments for life. Your frames, tuned to your face.",
      },
    ],
  },

  // ---- Products (New Arrivals grid) ----
  products: [
    { name: "Aurea Round",     price: 4499, tag: "Bestseller", img: "img/p1.jpg" },
    { name: "Sloane Browline", price: 3999, tag: "Classic",    img: "img/p2.jpg" },
    { name: "Rosé Cat-Eye",    price: 5299, tag: "New",        img: "img/p3.jpg" },
    { name: "Riviera Crystal", price: 4899, tag: "Summer",     img: "img/p4.jpg" },
    { name: "Marine Square",   price: 3599, tag: "Polarised",  img: "img/p5.jpg" },
    { name: "Candy Pop",       price: 2999, tag: "New",        img: "img/p6.jpg" },
    { name: "Metro Club",      price: 4199, tag: "Iconic",     img: "img/p7.jpg" },
    { name: "Costa Wayfarer",  price: 3799, tag: "Bestseller", img: "img/p8.jpg" },
  ],

  // ---- Horizontal showcase (featured frames) ----
  showcase: [
    { name: "Riviera Crystal", line: "Sun / Unisex",   img: "img/p4.jpg" },
    { name: "Aurea Round",     line: "Optical / Gold", img: "img/p1.jpg" },
    { name: "Metro Club",      line: "Optical / Retro",img: "img/p7.jpg" },
    { name: "Costa Wayfarer",  line: "Sun / Polarised",img: "img/p8.jpg" },
    { name: "Rosé Cat-Eye",    line: "Sun / Women",    img: "img/p3.jpg" },
  ],

  // ---- Services ----
  services: [
    {
      icon: "eye",
      title: "Computerised Eye Test",
      desc: "Free comprehensive eye check-up with the latest auto-refraction technology.",
    },
    {
      icon: "lens",
      title: "Precision Lens Fitting",
      desc: "Single vision, progressive, blue-cut and photochromic lenses fitted same day.",
    },
    {
      icon: "frame",
      title: "Frame Styling & Repair",
      desc: "Personal styling advice, plus free lifetime adjustments and quick repairs.",
    },
    {
      icon: "kids",
      title: "Kids' Eyewear",
      desc: "Flexible, unbreakable frames and gentle eye exams designed for children.",
    },
  ],

  stats: [
    { value: 15, suffix: "+", label: "Years of expertise" },
    { value: 12000, suffix: "+", label: "Happy eyes" },
    { value: 800, suffix: "+", label: "Frames in store" },
    { value: 4.9, suffix: "★", label: "Google rating", decimals: 1 },
  ],

  // ---- Testimonials (marquee) ----
  testimonials: [
    { quote: "The eye test was so thorough, and my progressives are perfect. Best optician in the city.", name: "Priya S." },
    { quote: "Walked in for a repair, walked out with the most stylish frames I've ever owned.", name: "Arjun M." },
    { quote: "They adjusted my glasses three times until the fit was flawless — free of charge.", name: "Kavita R." },
    { quote: "My daughter actually loves wearing her glasses now. Thank you!", name: "Rohit T." },
    { quote: "Genuine brands, honest prices, and the staff really knows optics.", name: "Sneha D." },
    { quote: "Got blue-cut lenses for work — my eyes feel so much better. Highly recommend.", name: "Vikram J." },
  ],

  // ---- Brand marquee (fictional demo brands) ----
  brands: ["AURELO", "VISTRA", "OPTIQUE", "LUNARIS", "FOCALE", "CLARO", "VERRE"],

  // ---- Footer ----
  footer: {
    note: "Crafted for people who love their eyes.",
    credit: "Website by DP Studio", // your seller branding
    creditUrl: "mailto:mdipakpatidar@gmail.com",
  },
};
