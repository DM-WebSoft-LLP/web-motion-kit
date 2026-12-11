import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./style.css";
import { splitToChars } from "./animations/splitText";
import { initMagnetic } from "./animations/magnetic";
import { initTilt } from "./animations/tilt";

gsap.registerPlugin(ScrollTrigger);

const $$ = <T extends HTMLElement>(sel: string): T[] =>
  Array.from(document.querySelectorAll<T>(sel));

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function revealImmediately(): void {
  // No-motion fallback: ensure everything is simply visible.
  $$("[data-fade], [data-split], [data-line]").forEach((el) => {
    gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
  });
}

function heroHeadline(): void {
  $$("[data-split]").forEach((line, i) => {
    const chars = splitToChars(line);
    gsap.from(chars, {
      yPercent: 120,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      stagger: 0.03,
      delay: 0.15 + i * 0.12,
    });
  });
}

function fadeReveals(): void {
  gsap.set("[data-fade]", { opacity: 0, y: 28 });
  ScrollTrigger.batch("[data-fade]", {
    start: "top 88%",
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        overwrite: true,
      }),
  });
}

function countUps(): void {
  $$("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count ?? "0");
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      },
    });
  });
}

function horizontalScroll(): void {
  const track = document.querySelector<HTMLElement>("[data-horizontal]");
  if (!track) return;
  const section = track.parentElement;
  if (!section) return;

  const distance = () => track.scrollWidth - window.innerWidth;

  gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });
}

function marquee(): void {
  const track = document.querySelector<HTMLElement>(".marquee__track");
  if (!track) return;
  // The track holds two identical halves; scroll one full half then loop.
  gsap.to(track, {
    xPercent: -50,
    repeat: -1,
    duration: 22,
    ease: "none",
  });
}

function lineReveals(): void {
  $$("[data-line]").forEach((line) => {
    const inner = document.createElement("span");
    inner.style.display = "block";
    inner.style.willChange = "transform";
    while (line.firstChild) inner.appendChild(line.firstChild);
    line.appendChild(inner);

    gsap.from(inner, {
      yPercent: 110,
      ease: "power4.out",
      duration: 1.1,
      scrollTrigger: {
        trigger: line,
        start: "top 85%",
      },
    });
  });
}

function progressBar(): void {
  const bar = document.querySelector<HTMLElement>("#progress");
  if (!bar) return;
  gsap.to(bar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
    },
  });
}

function init(): void {
  // Pointer interactions are fine regardless of reduced-motion preference.
  initMagnetic();
  initTilt();

  if (prefersReduced) {
    revealImmediately();
    progressBar();
    return;
  }

  heroHeadline();
  fadeReveals();
  countUps();
  horizontalScroll();
  marquee();
  lineReveals();
  progressBar();

  // Recalculate pinned/scrubbed triggers once fonts and layout settle.
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
