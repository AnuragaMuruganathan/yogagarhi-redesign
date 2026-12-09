"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import Img from "./Img";
import { Close, Menu } from "./icons";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`logo ${light ? "logo--light" : ""}`} aria-label="Yogagarhi, back to top">
      <Img name="logo-spiral" alt="" sizes="48px" priority className="logo-mark" />
      <span className="logo-word" translate="no">YOGAGARHI</span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home", ...nav.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    // While the menu is open, the page behind it can't be reached by Tab or a screen reader.
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => (el.inert = open));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the panel first, then jump, so the menu never blocks the landing.
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? "is-active" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={go("contact")} className="btn btn--teal header-cta">
          Apply now
        </a>
        <button
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close width={26} height={26} /> : <Menu width={26} height={26} />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} tabIndex={open ? 0 : -1}>
              {n.label}
            </a>
          ))}
          <a href="#contact" onClick={go("contact")} className="btn btn--teal" tabIndex={open ? 0 : -1}>
            Apply now
          </a>
        </nav>
      </div>
    </header>
  );
}
