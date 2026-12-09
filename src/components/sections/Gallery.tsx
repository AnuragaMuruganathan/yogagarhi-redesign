"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Title from "../Title";
import { contact, gallery } from "@/lib/content";
import { Arrow, ArrowLeft, Close, Instagram } from "../icons";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = gallery.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTile = useRef<HTMLButtonElement | null>(null);
  const isOpen = open !== null;
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + n) % n)), [n]);

  // Open: focus Close and keep Tab inside the viewer. Close: return focus to the tile.
  useEffect(() => {
    if (!isOpen) return;
    const tile = lastTile.current;
    dialogRef.current?.querySelector<HTMLButtonElement>(".lb-close")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const btns = [...dialogRef.current.querySelectorAll<HTMLButtonElement>(".lb-btn")];
        const first = btns[0];
        const last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!btns.includes(document.activeElement as HTMLButtonElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      tile?.focus({ preventScroll: true });
    };
  }, [isOpen, step]);

  return (
    <section id="gallery" className="frame gallery dark">
      <div className="gallery-head" data-reveal>
        <Title>Life at the ashram</Title>
        <p className="lead">Rice terraces, jungle streams and a daily rhythm of practice and community.</p>
        <a className="btn btn--gold" href={contact.instagram} target="_blank" rel="noopener noreferrer">
          <Instagram width={18} height={18} /> Follow on Instagram
        </a>
      </div>
      {gallery.map((g, k) => (
        <button key={g.name} className={`g-tile g-${g.area}`} onClick={(e) => {
            lastTile.current = e.currentTarget;
            setOpen(k);
          }} aria-label={`Open photo: ${g.alt}`} data-reveal>
          <Img name={g.name} alt={g.alt} position={g.pos} />
        </button>
      ))}

      <AnimatePresence>
        {open !== null && (
          <motion.div
            ref={dialogRef}
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={open}
                className="lightbox-fig"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Img name={gallery[open].name} alt={gallery[open].alt} sizes="90vw" />
                <figcaption>{gallery[open].alt}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lb-btn lb-close" aria-label="Close" onClick={() => setOpen(null)}>
              <Close width={24} height={24} />
            </button>
            <button
              className="lb-btn lb-prev"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              <ArrowLeft width={24} height={24} />
            </button>
            <button
              className="lb-btn lb-next"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              <Arrow width={24} height={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
