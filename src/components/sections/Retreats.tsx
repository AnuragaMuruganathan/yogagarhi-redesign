"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Title from "../Title";
import { retreatTiles, retreats, wa } from "@/lib/content";
import { Check, WhatsApp } from "../icons";

const includes = ["Daily yoga practice", "Healing treatments", "Three plant-based meals", "Full campus access"];

export default function Retreats() {
  const [id, setId] = useState("7");
  const r = retreats.find((x) => x.id === id)!;
  return (
    <section id="retreats" className="frame retreats">
      <div className="retreats-text">
        <Title>Yoga retreats in Bali</Title>
        <p className="lead" data-reveal>
          Hatha and Vinyasa flow for every level in Ubud. Start any day, all year round.
        </p>
        <div className="switch switch--3" role="tablist" aria-label="Retreat length" data-reveal>
          {retreats.map((x) => (
            <button key={x.id} role="tab" aria-selected={id === x.id} className={id === x.id ? "is-on" : undefined} onClick={() => setId(x.id)}>
              {id === x.id && <motion.span layoutId="retreat-pill" className="switch-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="switch-label">{x.label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            className="retreat-card"
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="retreat-stay">{r.stay}</p>
            <p className="price">
              <small>From</small> {r.price} <small>per person</small>
            </p>
            <p>{r.text}</p>
            <ul className="includes">
              {includes.map((t) => (
                <li key={t}>
                  <Check width={16} height={16} /> {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <div className="row-actions retreats-actions" data-reveal>
          <a className="btn btn--teal" href={wa(`Namaste! I would like to book the ${r.label} retreat in Bali.`)} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={18} height={18} /> Book via WhatsApp
          </a>
          <p className="retreats-more">Retreats also run in Rishikesh and Varkala.</p>
        </div>
      </div>
      <div className="retreat-grid">
        {retreatTiles.map((t) => (
          <figure key={t.t} className={`retreat-tile r-${t.area}`} data-reveal data-parallax>
            <Img name={t.img} alt={t.t} position={t.pos} />
            <figcaption>{t.t}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
