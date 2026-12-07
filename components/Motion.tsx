"use client";

import { useRef, type ReactNode } from "react";
import {
  FINE_POINTER,
  HORIZONTAL_SCROLL,
  MOTION_OK,
  ScrollTrigger,
  SplitText,
  gsap,
  useGSAP,
} from "@/lib/gsap";

type Query = (selector: string) => HTMLElement[];
type Cleanup = () => void;

/*
  One motion layer for the whole page. Sections stay server components and
  mark what should move with data attributes:

  data-hero, data-hero-panel, data-hero-pattern, data-hero-lead, data-intro
  data-progress        header scroll progress line
  data-marquee         section holding data-marquee-track rows
  data-reveal          fades up as it enters (batched)
  data-wipe            screenshot wiped open, image parallax inside
  data-count           number counts up from zero
  data-tilt            tilts toward the cursor
  data-magnetic        drifts toward the cursor
  data-h-pin / data-h-track / data-h-bar / data-h-pattern   web3 row
  .display-title       section titles, revealed letter by letter
  .adire-ring          stitched rings that slowly turn
*/
export default function Motion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q: Query = (selector) => gsap.utils.toArray<HTMLElement>(selector, root.current);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (context) => {
        heroIntro(q, context);
        heroScrollOut(q);
        spinRings(q);
        scrollProgress(q);
        marquee(q);
        titles(q);
        reveals(q);
        wipes(q);
        counters(q);
        bandReveal(q);
        jelly(q);
        if (!window.matchMedia(HORIZONTAL_SCROLL).matches) scrambleOnScroll(q);
      });

      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const cleanups = [heroPointer(q), tilt(q), magnetic(q), dyeHover(q), titleJolt(q), navScramble(q)];
        return () => cleanups.forEach((cleanup) => cleanup());
      });

      mm.add(HORIZONTAL_SCROLL, () => hackathonRow(q));

      // Fonts change line lengths and section heights; measure again once loaded.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  // 3D scroll effects can project past the screen edges. `clip` (unlike
  // `hidden`) cuts them off without breaking the sticky header or pinning.
  return (
    <div ref={root} className="overflow-x-clip">
      {children}
    </div>
  );
}

/* ───────────── Hero ───────────── */

function heroIntro(q: Query, context: gsap.Context) {
  const [hero] = q("[data-hero]");
  if (!hero) return;

  const panel = hero.querySelector<HTMLElement>("[data-hero-panel]");
  const heading = hero.querySelector<HTMLElement>("h1");
  const lead = hero.querySelector<HTMLElement>("[data-hero-lead]");
  const motifs = gsap.utils.toArray<SVGGElement>(hero.querySelectorAll(".adire-motif"));
  const intro = gsap.utils.toArray<HTMLElement>(hero.querySelectorAll("[data-intro]"));
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!panel || !heading || !lead) return;

  // The dye lands here, then the cloth spreads out from it.
  const drop = { x: 0.72, y: 0.38 };
  const panelBox = panel.getBoundingClientRect();
  const dropX = panelBox.left + panelBox.width * drop.x;
  const dropY = panelBox.top + panelBox.height * drop.y;
  const distances = motifs.map((motif) => {
    const box = motif.getBoundingClientRect();
    return Math.hypot(box.left + box.width / 2 - dropX, box.top + box.height / 2 - dropY);
  });
  const farthest = Math.max(...distances, 1);

  const headingSplit = SplitText.create(heading, { type: "lines,chars", mask: "lines" });
  const leadSplit = SplitText.create(lead, { type: "lines", mask: "lines" });

  gsap.set(intro, { visibility: "visible", animation: "none" });

  const tl = gsap.timeline({
    defaults: { ease: "expo.out" },
    onComplete: () => {
      // Hand the text back to the browser so it rewraps on resize.
      headingSplit.revert();
      leadSplit.revert();
      panel.dataset.ready = "true";
      if (window.matchMedia(FINE_POINTER).matches) context.add(() => heroType(hero, heading));
    },
  });

  tl.fromTo(
    panel,
    { clipPath: `circle(0% at ${drop.x * 100}% ${drop.y * 100}%)` },
    { clipPath: `circle(150% at ${drop.x * 100}% ${drop.y * 100}%)`, duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
  )
    .from(
      motifs,
      {
        scale: 0,
        rotate: -90,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 1.2,
        ease: "back.out(1.6)",
        stagger: (index) => (distances[index] / farthest) * 0.9,
      },
      0.25,
    )
    .from(header, { yPercent: -100, opacity: 0, duration: 0.9 }, 0.5)
    .from(hero.querySelector("[data-hero-pill]"), { y: 20, opacity: 0, duration: 0.8 }, 0.7)
    .from(
      headingSplit.chars,
      { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.014, transformOrigin: "0% 100%" },
      0.75,
    )
    .from(leadSplit.lines, { yPercent: 105, duration: 0.9, stagger: 0.08 }, 1.25)
    .from(
      hero.querySelectorAll("[data-hero-cta]"),
      { scale: 0.6, opacity: 0, duration: 0.9, ease: "back.out(2)", stagger: 0.08 },
      1.45,
    )
    .from(hero.querySelector("[data-hero-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.2, ease: "expo.inOut" }, 1.5)
    .from(hero.querySelectorAll("[data-hero-stat]"), { y: 30, opacity: 0, duration: 0.8, stagger: 0.1 }, 1.65);
}

function heroScrollOut(q: Query) {
  const [hero] = q("[data-hero]");
  const content = hero?.querySelector("[data-hero-content]");
  const pattern = hero?.querySelector("[data-hero-pattern]");
  if (!hero || !content || !pattern) return;
  // On phones the fade leaves an empty indigo band as you scroll past.
  if (!window.matchMedia("(min-width: 768px)").matches) return;

  const scroll = { trigger: hero, start: "top top", end: "bottom top", scrub: 1 };
  gsap.to(content, { yPercent: -18, opacity: 0.25, ease: "none", scrollTrigger: scroll });
  gsap.to(pattern, { scale: 1.25, rotate: 12, ease: "none", scrollTrigger: { ...scroll } });
}

// Each motif swells as the cursor passes, like dye spreading into the cloth.
function heroPointer(q: Query): Cleanup {
  const [panel] = q("[data-hero-panel]");
  const pattern = panel?.querySelector<HTMLElement>("[data-hero-pattern]");
  if (!panel || !pattern) return () => {};

  const motifs = gsap.utils.toArray<SVGGElement>(panel.querySelectorAll(".adire-motif"));
  const scales = motifs.map((motif) => gsap.quickTo(motif, "scale", { duration: 0.6, ease: "power3.out" }));
  const driftX = gsap.quickTo(pattern, "x", { duration: 1.2, ease: "power3.out" });
  const driftY = gsap.quickTo(pattern, "y", { duration: 1.2, ease: "power3.out" });
  gsap.set(motifs, { transformOrigin: "50% 50%" });

  const onMove = (event: PointerEvent) => {
    if (!panel.dataset.ready) return; // let the intro finish first
    const box = panel.getBoundingClientRect();
    driftX(((event.clientX - box.left) / box.width - 0.5) * -40);
    driftY(((event.clientY - box.top) / box.height - 0.5) * -40);
    motifs.forEach((motif, index) => {
      const m = motif.getBoundingClientRect();
      const distance = Math.hypot(m.left + m.width / 2 - event.clientX, m.top + m.height / 2 - event.clientY);
      scales[index](1 + Math.max(0, 1 - distance / 220) * 0.45);
    });
  };
  const onLeave = () => {
    driftX(0);
    driftY(0);
    scales.forEach((scale) => scale(1));
  };

  panel.addEventListener("pointermove", onMove);
  panel.addEventListener("pointerleave", onLeave);
  return () => {
    panel.removeEventListener("pointermove", onMove);
    panel.removeEventListener("pointerleave", onLeave);
  };
}

// Stitched rings turn slowly, and only while their pattern is on screen.
function spinRings(q: Query) {
  q("svg").forEach((svg) => {
    const rings = gsap.utils.toArray<SVGCircleElement>(svg.querySelectorAll(".adire-ring"));
    if (rings.length === 0) return;

    const spin = gsap.timeline({ paused: true });
    rings.forEach((ring, index) => {
      const origin = `${ring.getAttribute("cx")} ${ring.getAttribute("cy")}`;
      const reverse = ring.classList.contains("adire-ring-reverse");
      spin.to(
        ring,
        { rotation: reverse ? -360 : 360, svgOrigin: origin, duration: 24 + (index % 5) * 7, ease: "none", repeat: -1 },
        0,
      );
    });

    ScrollTrigger.create({
      trigger: svg,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
    });
  });
}

/* ───────────── Page-wide ───────────── */

function scrollProgress(q: Query) {
  const bar = document.querySelector("[data-progress]") ?? q("[data-progress]")[0];
  if (!bar) return;
  gsap.fromTo(
    bar,
    { scaleX: 0 },
    { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 0.4 } },
  );
}

// Two crossed tapes. They run on their own, then speed up, flip direction and
// lean with the scroll.
function marquee(q: Query) {
  const [section] = q("[data-marquee]");
  if (!section) return;

  const tracks = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-marquee-track]"));
  const loops = tracks.map((track) => {
    const direction = Number(track.dataset.direction ?? 1);
    const loop = gsap.fromTo(
      track,
      { xPercent: direction > 0 ? 0 : -50 },
      { xPercent: direction > 0 ? -50 : 0, duration: Number(track.dataset.duration ?? 40), ease: "none", repeat: -1 },
    );
    // Start far into the repeats so scrolling up can run it backwards.
    loop.totalTime(loop.duration() * 200);
    return loop;
  });
  const settle = gsap.delayedCall(0.2, () => skews.forEach((skew) => skew(0))).pause();
  const skews = tracks.map((track) => gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3.out" }));

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => loops.forEach((loop) => loop.paused(!self.isActive)),
    onUpdate: (self) => {
      const velocity = self.getVelocity();
      const boost = 1 + Math.min(Math.abs(velocity) / 300, 6);
      loops.forEach((loop) => {
        gsap.to(loop, {
          timeScale: boost * self.direction,
          duration: 0.15,
          overwrite: true,
          onComplete: () => {
            gsap.to(loop, { timeScale: self.direction, duration: 1.2, ease: "power2.out" });
          },
        });
      });
      const lean = gsap.utils.clamp(-10, 10, velocity / -180);
      skews.forEach((skew) => skew(lean));
      settle.restart(true);
    },
  });

  gsap.from(section.querySelectorAll("[data-marquee-tape]"), {
    xPercent: (index) => (index % 2 === 0 ? -30 : 30),
    rotate: 0,
    opacity: 0,
    duration: 1.4,
    ease: "expo.out",
    stagger: 0.12,
    scrollTrigger: { trigger: section, start: "top 90%", end: "bottom top", toggleActions: "play none none reverse" },
  });
}

function titles(q: Query) {
  q(".display-title").forEach((title) => {
    SplitText.create(title, {
      type: "lines,chars",
      mask: "lines",
      charsClass: "title-char",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 120,
          rotate: 10,
          transformOrigin: "0% 100%",
          duration: 1,
          ease: "expo.out",
          stagger: 0.02,
          scrollTrigger: { trigger: title, start: "top 88%", end: "bottom top", toggleActions: "play none none reverse" },
        }),
    });
  });
}

function reveals(q: Query) {
  const items = q("[data-reveal]");
  if (items.length === 0) return;
  gsap.set(items, { autoAlpha: 0, y: 48 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.09, overwrite: true }),
  });
}

function wipes(q: Query) {
  q("[data-wipe]").forEach((frame) => {
    const fromRight = frame.dataset.wipe === "right";
    gsap.fromTo(
      frame,
      { clipPath: fromRight ? "inset(6% 0% 6% 100% round 24px)" : "inset(6% 100% 6% 0% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        duration: 1.5,
        ease: "expo.inOut",
        scrollTrigger: { trigger: frame, start: "top 82%", end: "bottom top", toggleActions: "play none none reverse" },
      },
    );

    const image = frame.querySelector("img");
    if (image) {
      gsap.fromTo(
        image,
        { scale: 1.3, yPercent: -6 },
        { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 1 } },
      );
    }
  });
}

// "70K+" counts 0 → 70 and keeps its prefix and suffix.
function counters(q: Query) {
  q("[data-count]").forEach((element) => {
    const match = element.textContent?.match(/^(\D*)([\d.,]+)(.*)$/);
    if (!match) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    const counter = { value: 0 };
    element.textContent = `${prefix}0${suffix}`;

    // Hero numbers wait for the intro; the rest count when scrolled to.
    const inHero = Boolean(element.closest("[data-hero]"));
    gsap.to(counter, {
      value: target,
      duration: 2,
      delay: inHero ? 1.7 : 0,
      ease: "power3.out",
      onUpdate: () => {
        element.textContent = `${prefix}${Math.round(counter.value).toLocaleString("en-US")}${suffix}`;
      },
      scrollTrigger: inHero ? undefined : { trigger: element, start: "top 92%", toggleActions: "play none none none" },
    });
  });
}

/* ───────────── Cursor ───────────── */

function tilt(q: Query): Cleanup {
  const cleanups = q("[data-tilt]").map((card) => {
    const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
    const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
    gsap.set(card, { transformPerspective: 900, transformOrigin: "50% 50%" });

    // Cards are covered by their stretched link, so listen on the whole card.
    const surface = card.closest<HTMLElement>("article") ?? card;
    const onMove = (event: PointerEvent) => {
      const box = card.getBoundingClientRect();
      rotateY(gsap.utils.clamp(-10, 10, ((event.clientX - box.left) / box.width - 0.5) * 14));
      rotateX(gsap.utils.clamp(-10, 10, ((event.clientY - box.top) / box.height - 0.5) * -14));
    };
    const onLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    surface.addEventListener("pointermove", onMove);
    surface.addEventListener("pointerleave", onLeave);
    return () => {
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

function magnetic(q: Query): Cleanup {
  const cleanups = q("[data-magnetic]").map((button) => {
    const moveX = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3.out" });
    const moveY = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      moveX((event.clientX - (box.left + box.width / 2)) * 0.35);
      moveY((event.clientY - (box.top + box.height / 2)) * 0.45);
    };
    const onLeave = () => {
      gsap.to(button, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)", overwrite: true });
    };

    button.addEventListener("pointermove", onMove);
    button.addEventListener("pointerleave", onLeave);
    return () => {
      button.removeEventListener("pointermove", onMove);
      button.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

/* ───────────── Web3 projects ───────────── */

// Desktop only: the indigo band pins and the builds slide past sideways.
function hackathonRow(q: Query) {
  const [pin] = q("[data-h-pin]");
  const track = pin?.querySelector<HTMLElement>("[data-h-track]");
  if (!pin || !track) return;

  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
  const scroll = {
    trigger: pin,
    start: "top top",
    end: () => `+=${distance()}`,
    pin: true,
    scrub: 1,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  };

  const slide = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: scroll });

  const bar = pin.querySelector("[data-h-bar]");
  if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...scroll, pin: false } });

  const pattern = pin.querySelector("[data-h-pattern]");
  if (pattern) gsap.to(pattern, { rotate: 120, scale: 1.4, ease: "none", scrollTrigger: { ...scroll, pin: false } });

  // Each card swings in as it crosses into view, then settles.
  gsap.utils.toArray<HTMLElement>(track.querySelectorAll(".h-card")).forEach((card) => {
    gsap.fromTo(
      card,
      { rotate: 6, yPercent: 14, opacity: 0.35 },
      {
        rotate: 0,
        yPercent: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 95%", end: "left 62%", scrub: true },
      },
    );
    ScrollTrigger.create({
      trigger: card,
      containerAnimation: slide,
      start: "left 85%",
      once: true,
      onEnter: () => decode(card),
    });

    const image = card.querySelector("img");
    if (image) {
      gsap.fromTo(
        image,
        { xPercent: -8, scale: 1.2 },
        {
          xPercent: 8,
          scale: 1.2,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        },
      );
    }
  });
}

/* ───────────── Going further ───────────── */

// The headline is a variable font: letters near the cursor swell wider and
// heavier, so a wave rolls through the type as the pointer moves.
function heroType(hero: HTMLElement, heading: HTMLElement) {
  let letters: { element: HTMLElement; width: gsap.QuickToFunc; weight: gsap.QuickToFunc }[] = [];

  SplitText.create(heading, {
    type: "lines,chars",
    linesClass: "hero-line",
    charsClass: "hero-char",
    autoSplit: true,
    onSplit: (self) => {
      gsap.set(self.chars, { "--wd": 84, "--wg": 700 });
      letters = self.chars.map((element) => ({
        element: element as HTMLElement,
        width: gsap.quickTo(element, "--wd", { duration: 0.5, ease: "power3.out" }),
        weight: gsap.quickTo(element, "--wg", { duration: 0.5, ease: "power3.out" }),
      }));
    },
  });

  const onMove = (event: PointerEvent) => {
    letters.forEach(({ element, width, weight }) => {
      const box = element.getBoundingClientRect();
      const distance = Math.hypot(box.left + box.width / 2 - event.clientX, box.top + box.height / 2 - event.clientY);
      const pull = Math.max(0, 1 - distance / 260) ** 1.6;
      width(84 + pull * 16);
      weight(700 + pull * 100);
    });
  };
  const onLeave = () => {
    letters.forEach(({ width, weight }) => {
      width(84);
      weight(700);
    });
  };

  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}

// Hovering a screenshot floods it with indigo from the point the cursor came
// in, and the dye drains back toward wherever it leaves.
function dyeHover(q: Query): Cleanup {
  const cleanups = q("[data-dye-overlay]").map((overlay) => {
    const surface = overlay.closest<HTMLElement>("article");
    const frame = overlay.parentElement;
    const label = overlay.querySelector("[data-dye-label]");
    if (!surface || !frame) return () => {};

    const pointAt = (event: PointerEvent) => {
      const box = frame.getBoundingClientRect();
      return `${event.clientX - box.left}px ${event.clientY - box.top}px`;
    };
    const onEnter = (event: PointerEvent) => {
      const at = pointAt(event);
      gsap.fromTo(
        overlay,
        { clipPath: `circle(0% at ${at})` },
        { clipPath: `circle(140% at ${at})`, duration: 0.9, ease: "expo.out", overwrite: true },
      );
      if (label) gsap.fromTo(label, { y: 24, opacity: 0, rotate: -6 }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, delay: 0.1, ease: "back.out(2)", overwrite: true });
    };
    const onLeave = (event: PointerEvent) => {
      gsap.to(overlay, { clipPath: `circle(0% at ${pointAt(event)})`, duration: 0.6, ease: "expo.inOut", overwrite: true });
    };

    surface.addEventListener("pointerenter", onEnter);
    surface.addEventListener("pointerleave", onLeave);
    return () => {
      surface.removeEventListener("pointerenter", onEnter);
      surface.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

// Running the cursor over a section title jolts each letter marigold.
function titleJolt(q: Query): Cleanup {
  const cleanups = q(".display-title").map((title) => {
    const onOver = (event: PointerEvent) => {
      const letter = (event.target as HTMLElement).closest<HTMLElement>(".title-char");
      if (!letter || gsap.isTweening(letter)) return;
      gsap
        .timeline()
        .to(letter, { skewX: -14, xPercent: 6, color: "#F2B300", duration: 0.14, ease: "power2.out" })
        .to(letter, { skewX: 0, xPercent: 0, color: "inherit", duration: 1.1, ease: "elastic.out(1, 0.3)", clearProps: "color" });
    };
    title.addEventListener("pointerover", onOver);
    return () => title.removeEventListener("pointerover", onOver);
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

// The web3 band opens like the hero: a circle of dye spreading as you
// scroll into it.
function bandReveal(q: Query) {
  const [section] = q("#web3");
  const band = section?.querySelector(".h-band");
  if (!section || !band) return;
  gsap.fromTo(
    band,
    { clipPath: "circle(12% at 50% 40%)" },
    {
      clipPath: "circle(150% at 50% 40%)",
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "top 15%", scrub: 1 },
    },
  );
}

/* ───────────── Unusual ───────────── */

const HEX = "0123456789abcdefx";

// Card details arrive as hex gibberish and decode, like reading a transaction.
function decode(container: HTMLElement) {
  container.querySelectorAll<HTMLElement>("[data-scramble]").forEach((line, index) => {
    const text = line.dataset.text ?? line.textContent ?? "";
    line.dataset.text = text;
    gsap.fromTo(
      line,
      { scrambleText: { text: text.replace(/\S/g, "0"), chars: HEX } },
      { duration: 1.6, delay: index * 0.15, ease: "none", scrambleText: { text, chars: HEX, revealDelay: 0.3, speed: 0.5 } },
    );
  });
}

function scrambleOnScroll(q: Query) {
  q(".h-card").forEach((card) => {
    ScrollTrigger.create({ trigger: card, start: "top 80%", once: true, onEnter: () => decode(card) });
  });
}

function navScramble(q: Query): Cleanup {
  const cleanups = q("[data-site-header] nav a").map((link) => {
    const text = link.textContent ?? "";
    const onEnter = () => {
      gsap.to(link, { duration: 0.6, scrambleText: { text, chars: "upperAndLowerCase", speed: 0.8 }, overwrite: true });
    };
    link.addEventListener("pointerenter", onEnter);
    return () => link.removeEventListener("pointerenter", onEnter);
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

// Screenshots wobble and shear with scroll speed, like jelly.
function jelly(q: Query) {
  const frames = q("[data-tilt]");
  if (frames.length === 0) return;
  const shears = frames.map((frame) => gsap.quickTo(frame, "skewY", { duration: 0.6, ease: "power3.out" }));
  const settle = gsap.delayedCall(0.15, () => shears.forEach((shear) => shear(0))).pause();
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const shear = gsap.utils.clamp(-7, 7, self.getVelocity() / -260);
      shears.forEach((set) => set(shear));
      settle.restart(true);
    },
  });
}
