"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Site-wide scroll motion. Everything animates transform/opacity only and stays
 * inside its own section: no pins, no layout changes.
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero intro
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".hero-media", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
        .fromTo(".hero-letter", { y: 0, yPercent: 115, rotate: 8 }, { y: 0, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.05 }, 0.25)
        .fromTo(".hero-in", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.6);

      // Headings: words rise from their own line box
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".w > span"),
          { y: 0, yPercent: 110 },
          { y: 0, yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top bottom", once: true } },
        );
      });

      // Blocks and grid tiles fade up once, in a wave
      ScrollTrigger.batch("[data-reveal]", {
        start: "top bottom",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(batch, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: { each: 0.04, amount: 0.2 }, overwrite: true }),
      });

      // Images drift slightly inside their own frame
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -3, scale: 1.08 },
          { yPercent: 3, scale: 1.08, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });

      // Logo spiral draws itself as its section scrolls in
      gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: path.closest("section, footer") ?? path, start: "top 85%", end: "bottom 60%", scrub: 0.8 },
          },
        );
      });
    });

    root.classList.add("motion-ready");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
