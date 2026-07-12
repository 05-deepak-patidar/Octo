// All GSAP / ScrollTrigger scenes, one function per section.

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

/* Wrap each word of an element in overflow-hidden spans for reveals */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="w"><i>${w}</i></span>`).join(" ");
}

/* =============== scenes =============== */

function scenePreloaderAndHeroIntro(lenis) {
  const preloader = $("#preloader");
  const counter = { v: 0 };
  lenis.stop();

  const tl = gsap.timeline({
    defaults: { ease: "power4.out" },
    onComplete: () => lenis.start(),
  });

  tl.from(".preloader__name", { yPercent: 120, duration: 0.9 })
    .to(
      counter,
      {
        v: 100,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => {
          $("#preloaderCount").textContent = `${Math.round(counter.v)}%`;
        },
      },
      "<0.2"
    )
    .to(".preloader__inner", { autoAlpha: 0, y: -30, duration: 0.45, ease: "power2.in" })
    .to(preloader, {
      yPercent: -100,
      duration: 0.9,
      ease: "power4.inOut",
      onComplete: () => preloader.remove(),
    })
    // ---- hero intro ----
    .from(".hero__title .split-line > span", { yPercent: 115, duration: 1.1, stagger: 0.12 }, "-=0.45")
    .from(".hero__eyebrow", { autoAlpha: 0, y: 20, duration: 0.7 }, "-=0.8")
    .from(".hero__sub", { autoAlpha: 0, y: 24, duration: 0.7 }, "-=0.6")
    .from(".hero__actions", { autoAlpha: 0, y: 24, duration: 0.7 }, "-=0.55")
    .from("#heroVisual", { autoAlpha: 0, scale: 0.94, y: 30, duration: 1.1 }, "-=0.9")
    .from(".hero__ring", { scale: 1.12, autoAlpha: 0, duration: 1 }, "-=0.7")
    .from("#scrollCue", { autoAlpha: 0, duration: 0.6 }, "-=0.5");
}

function sceneHeroParallax() {
  gsap.to("#heroVisual", {
    yPercent: 14,
    ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__content", {
    yPercent: -8,
    autoAlpha: 0.25,
    ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom 30%", scrub: true },
  });
  gsap.fromTo(
    "#scrollCue",
    { autoAlpha: 1 },
    {
      autoAlpha: 0,
      immediateRender: false,
      scrollTrigger: { start: 40, end: 180, scrub: true },
    }
  );

  // gentle mouse tilt on the hero image (desktop pointers only)
  if (window.matchMedia("(pointer: fine)").matches) {
    const visual = $("#heroVisual");
    gsap.set(visual, { transformPerspective: 900 });
    const rx = gsap.quickTo(visual, "rotationX", { duration: 0.6, ease: "power2.out" });
    const ry = gsap.quickTo(visual, "rotationY", { duration: 0.6, ease: "power2.out" });
    $("#hero").addEventListener("mousemove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      ry(nx * 10);
      rx(ny * -10);
    });
  }
}

function sceneStory() {
  const beats = $$(".story__beat");
  if (!beats.length) return;
  gsap.set(beats, { autoAlpha: 0 });

  const IN = 1, HOLD = 1.6, OUT = 1;
  const total = beats.length * (IN + HOLD) + (beats.length - 1) * OUT;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#storyPin",
      start: "top top",
      end: "+=320%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  });

  // continuous media motion across the whole pin
  tl.fromTo(
    ".story__media",
    { rotation: -6, scale: 0.92 },
    { rotation: 10, scale: 1.08, duration: total, ease: "none" },
    0
  );
  tl.fromTo(
    "#storyProgress i",
    { scaleX: 0 },
    { scaleX: 1, duration: total, ease: "none" },
    0
  );

  let t = 0;
  beats.forEach((beat, i) => {
    tl.fromTo(
      beat,
      { autoAlpha: 0, y: 46, filter: "blur(10px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: IN, ease: "power2.out" },
      t
    );
    // crossfade background tint per phase
    if (i === 1) tl.to(".story__tint--2", { opacity: 1, duration: IN, ease: "none" }, t);
    if (i === 2) tl.to(".story__tint--3", { opacity: 1, duration: IN, ease: "none" }, t);
    t += IN + HOLD;
    if (i < beats.length - 1) {
      tl.to(beat, { autoAlpha: 0, y: -46, filter: "blur(10px)", duration: OUT, ease: "power2.in" }, t);
      t += OUT;
    }
  });
}

function sceneCollection() {
  ScrollTrigger.batch(".card", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 70, autoAlpha: 0, clipPath: "inset(14% 8% 14% 8% round 18px)" },
        {
          y: 0,
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0% round 18px)",
          duration: 1.05,
          ease: "power3.out",
          stagger: 0.09,
          overwrite: true,
        }
      ),
  });
}

function sceneShowcase() {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const track = $("#showcaseTrack");
    const dist = () => track.scrollWidth - window.innerWidth;

    const scrollTween = gsap.fromTo(
      track,
      { x: 0 },
      {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: "#featured",
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    // inner-image parallax as slides travel
    $$(".slide img").forEach((img) => {
      gsap.fromTo(
        img,
        { xPercent: -7 },
        {
          xPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".slide"),
            containerAnimation: scrollTween,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        }
      );
    });
  });
}

function sceneServices() {
  ScrollTrigger.batch(".service", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 56, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.1, overwrite: true }
      ),
  });

  $$(".services__media img").forEach((img) => {
    gsap.fromTo(
      img,
      { y: 50 },
      {
        y: -50,
        ease: "none",
        scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  // animated counters
  $$("[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals, 10) || 0;
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = decimals
              ? obj.v.toFixed(decimals)
              : Math.round(obj.v).toLocaleString("en-IN");
          },
        }),
    });
  });
}

function sceneTitles() {
  $$("[data-split]").forEach((el) => {
    splitWords(el);
    gsap.from(el.querySelectorAll(".w i"), {
      yPercent: 115,
      duration: 0.9,
      ease: "power4.out",
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });
}

function sceneVisitAndFooter() {
  gsap.from(".visit__info > *", {
    y: 44,
    autoAlpha: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.09,
    scrollTrigger: { trigger: "#visit", start: "top 74%", once: true },
  });
  gsap.from(".visit__map", {
    x: 60,
    autoAlpha: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: "#visit", start: "top 70%", once: true },
  });
  gsap.fromTo(
    ".footer__big",
    { xPercent: -3 },
    {
      xPercent: 3,
      ease: "none",
      scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
    }
  );
}

function sceneNav(lenis) {
  const nav = $("#nav");
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      nav.classList.toggle("nav--hidden", self.direction === 1 && self.scroll() > 140);
    },
  });

  // smooth anchor scrolling through Lenis
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -60, duration: 1.4 });
    });
  });
}

/* =============== public API =============== */

export function initAnimations(lenis) {
  // Lenis <-> ScrollTrigger wiring
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  scenePreloaderAndHeroIntro(lenis);
  sceneHeroParallax();
  sceneStory();
  sceneCollection();
  sceneShowcase();
  sceneServices();
  sceneTitles();
  sceneVisitAndFooter();
  sceneNav(lenis);

  // recalc pin distances once all images have loaded
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* prefers-reduced-motion: everything visible, no animation at all */
export function revealInstantly() {
  $("#preloader")?.remove();
  const firstBeat = document.querySelector(".story__beat");
  if (firstBeat) {
    firstBeat.style.opacity = "1";
    firstBeat.style.visibility = "visible";
  }
  document.querySelectorAll("[data-count]").forEach((el) => {
    const decimals = parseInt(el.dataset.decimals, 10) || 0;
    const v = parseFloat(el.dataset.count);
    el.textContent = decimals ? v.toFixed(decimals) : v.toLocaleString("en-IN");
  });
  const progress = document.querySelector("#storyProgress i");
  if (progress) progress.style.transform = "scaleX(1)";
}
