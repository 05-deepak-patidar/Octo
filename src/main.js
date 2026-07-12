// Entry point: hydrate the DOM from site.config.js, start smooth
// scrolling and the animation scenes.

import Lenis from "lenis";
import config from "../site.config.js";
import { initTheme } from "./theme.js";
import { initAnimations, revealInstantly } from "./animations.js";

/* ---------------- helpers ---------------- */

const $ = (sel) => document.querySelector(sel);
const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

const waNumber = config.whatsapp.replace(/\D/g, "");
export const waLink = (text) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

const inr = (n) => "₹" + n.toLocaleString("en-IN");

/* service icons: simple stroke SVGs keyed by config `icon` */
const ICONS = {
  eye: `<svg viewBox="0 0 48 48"><path d="M4 24s7.5-12 20-12 20 12 20 12-7.5 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="5.5"/></svg>`,
  lens: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="15"/><path d="M15 20a11 11 0 0 1 7-6M24 44v-5M24 9V4"/></svg>`,
  frame: `<svg viewBox="0 0 48 48"><circle cx="13" cy="27" r="8"/><circle cx="35" cy="27" r="8"/><path d="M21 27h6M5 27l-2-8M43 27l2-8"/></svg>`,
  kids: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16"/><path d="M17 21v2M31 21v2M17 30c2 2.5 4.5 4 7 4s5-1.5 7-4"/></svg>`,
};

/* ---------------- hydration ---------------- */

function hydrateBindings() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const val = get(config, el.dataset.bind);
    if (val !== undefined) el.textContent = val;
  });
  document.title = `${config.shopName} — ${config.hero.eyebrow}`;
}

function hydrateWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.wa);
  });
}

function hydrateHero() {
  const title = $("#heroTitle");
  const lines = config.hero.headlineLines;
  title.innerHTML = lines
    .map((line, i) => {
      const inner = i === lines.length - 1 ? `<em>${line}</em>` : line;
      return `<span class="split-line"><span>${inner}</span></span>`;
    })
    .join("");
  $("#heroImg").src = config.hero.heroImage;
}

function hydrateStory() {
  const copy = $("#storyCopy");
  copy.innerHTML = config.story.beats
    .map(
      (b) => `
      <div class="story__beat">
        <p class="kicker">${b.kicker}</p>
        <h3>${b.title}</h3>
        <p>${b.text}</p>
      </div>`
    )
    .join("");
  $("#storyImg").src = config.story.image;
}

function hydrateProducts() {
  $("#productGrid").innerHTML = config.products
    .map(
      (p) => `
      <article class="card">
        <div class="card__imgwrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
        </div>
        <div class="card__body">
          <h3 class="card__name">${p.name}</h3>
          <p class="card__price">${inr(p.price)}</p>
          <a class="card__buy" target="_blank" rel="noopener"
             href="${waLink(`Hi! I'm interested in the ${p.name} (${inr(p.price)}). Is it available?`)}">
            Order on WhatsApp
          </a>
        </div>
      </article>`
    )
    .join("");
}

function hydrateShowcase() {
  $("#showcaseTrack").innerHTML = config.showcase
    .map(
      (s, i) => `
      <figure class="slide">
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
        <span class="slide__num">0${i + 1}</span>
        <figcaption class="slide__meta">
          <h3>${s.name}</h3>
          <p>${s.line}</p>
        </figcaption>
      </figure>`
    )
    .join("");
}

function hydrateServices() {
  $("#servicesGrid").innerHTML = config.services
    .map(
      (s) => `
      <div class="service">
        ${ICONS[s.icon] || ICONS.eye}
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>`
    )
    .join("");

  $("#statsRow").innerHTML = config.stats
    .map(
      (s) => `
      <div class="stat">
        <div class="stat__value">
          <span data-count="${s.value}" data-decimals="${s.decimals || 0}">0</span><b>${s.suffix}</b>
        </div>
        <div class="stat__label">${s.label}</div>
      </div>`
    )
    .join("");
}

function hydrateTestimonials() {
  const card = (t) =>
    `<div class="tcard"><q>${t.quote}</q><span>— ${t.name}</span></div>`;
  const half = Math.ceil(config.testimonials.length / 2);
  const rowA = config.testimonials.slice(0, half).map(card).join("");
  const rowB = config.testimonials.slice(half).map(card).join("");
  // content doubled so the CSS -50% translate loops seamlessly
  $("#marqueeA .marquee__inner").innerHTML = rowA + rowA;
  $("#marqueeB .marquee__inner").innerHTML = rowB + rowB;
}

function hydrateBrands() {
  const items = config.brands.map((b) => `<span class="brand">${b}</span>`).join("");
  $("#brandMarquee .marquee__inner").innerHTML = items + items;
}

function hydrateVisit() {
  $("#hoursTable").innerHTML = config.hours
    .map((h) => `<tr><td>${h.day}</td><td>${h.time}</td></tr>`)
    .join("");
  $("#directionsBtn").href = config.mapUrl;
  const phone = $("#phoneLink");
  phone.href = `tel:${config.phone.replace(/\s/g, "")}`;
  phone.textContent = config.phone;
  const email = $("#emailLink");
  email.href = `mailto:${config.email}`;
  email.textContent = config.email;
  if (config.mapEmbedUrl) $("#mapFrame").src = config.mapEmbedUrl;
}

function hydrateFooter() {
  $("#copyright").textContent = `© ${new Date().getFullYear()} ${config.shopName}`;
  const credit = $("#creditLink");
  credit.textContent = config.footer.credit;
  credit.href = config.footer.creditUrl;
  $("#socialLinks").innerHTML = Object.entries(config.socials)
    .map(
      ([name, url]) =>
        `<a href="${url}" target="_blank" rel="noopener">${name[0].toUpperCase() + name.slice(1)}</a>`
    )
    .join("");
}

/* ---------------- boot ---------------- */

initTheme(config);
hydrateBindings();
hydrateWhatsAppLinks();
hydrateHero();
hydrateStory();
hydrateProducts();
hydrateShowcase();
hydrateServices();
hydrateTestimonials();
hydrateBrands();
hydrateVisit();
hydrateFooter();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion) {
  revealInstantly();
} else {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  initAnimations(lenis);
}
