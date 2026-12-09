"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img from "../Img";
import { heroSlides } from "@/lib/content";
import { Arrow, Star } from "../icons";

const WORD = "Yogagarhi";

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    // Hold the slide while the tab is in the background.
    const t = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(t);
  }, [reduce]);

  const s = heroSlides[i];

  return (
    <section id="home" className="frame hero" aria-label="Welcome">
      <div className="hero-copy">
        <p className="hero-offer hero-in">Early bird: flat $300 off March to July 2027 batches</p>
        <div className="hero-main">
        <p className="hero-word" translate="no">
          <span className="sr-only">{WORD}</span>
          {WORD.split("").map((ch, k) => (
            <span className="hero-letter-mask" key={k} aria-hidden="true">
              <span className="hero-letter">{ch}</span>
            </span>
          ))}
        </p>
        <h1 className="hero-title hero-in">Yoga Alliance certified teacher training in Bali, Rishikesh &amp; Varkala</h1>
        <p className="hero-lead hero-in">Ancient Himalayan wisdom. Authentic yoga, lived and taught.</p>
        <div className="hero-actions hero-in">
          <a href="#courses" className="btn btn--teal">
            Explore courses <Arrow width={18} height={18} />
          </a>
          <a href="#contact" className="btn btn--ghost">
            Book a free call
          </a>
        </div>
        </div>
        <div className="hero-trust hero-in">
          <Img name="yoga-alliance" alt="Yoga Alliance registered school" sizes="120px" className="hero-ya" priority />
          <div className="hero-rating">
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} width={16} height={16} />
              ))}
            </span>
            <span>Rated 5.0 by 100+ students on Google</span>
          </div>
        </div>
      </div>

      <div className="hero-media">
        <AnimatePresence initial={false}>
          <motion.div
            key={s.name}
            className="hero-slide"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4, ease: "easeInOut" }, scale: { duration: 7, ease: "easeOut" } }}
          >
            <Img name={s.name} alt={s.alt} sizes="(min-width: 1024px) 90vw, 200vw" priority={i === 0} position={s.pos} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
