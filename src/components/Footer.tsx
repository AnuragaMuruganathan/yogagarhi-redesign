"use client";

import { useEffect, useRef } from "react";
import { contact, nav } from "@/lib/content";
import { Logo } from "./Header";
import { Facebook, Instagram, Youtube } from "./icons";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="footer-row">
        <Logo light />
        <nav aria-label="Footer">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="socials">
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook />
          </a>
          <a href={contact.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Youtube />
          </a>
        </div>
      </div>
      <div className="footer-row footer-sub">
        <p className="sutra">
          <span lang="sa">योगश्चित्तवृत्तिनिरोधः</span> Yoga is the stilling of the fluctuations of the mind.
        </p>
        <p>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <span className="sep" aria-hidden="true" />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span className="sep" aria-hidden="true" />© 2026 YogaGarhi
        </p>
      </div>
    </footer>
  );
}
