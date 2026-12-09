"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Title from "../Title";
import { doshas, wa } from "@/lib/content";
import { Arrow } from "../icons";
import Spiral from "../Spiral";

export default function Prakriti() {
  const [id, setId] = useState("vata");
  const d = doshas.find((x) => x.id === id)!;
  return (
    <section id="prakriti" className="frame prakriti dark">
      <div className="prakriti-text">
        <Title>Discover your Prakriti</Title>
        <p className="lead" data-reveal>
          In Ayurveda, your constitution decides which practice brings you into balance. One size never fits all.
        </p>
        <div className="doshas" role="tablist" aria-label="Doshas" data-reveal>
          {doshas.map((x) => (
            <button key={x.id} role="tab" aria-selected={id === x.id} className={id === x.id ? "is-on" : undefined} onClick={() => setId(x.id)}>
              <span className="dosha-name">{x.name}</span>
              <span className="dosha-el">{x.element}</span>
              <Arrow width={20} height={20} />
              <span className="dosha-traits">{x.traits.join(", ")}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="prakriti-panel" role="tabpanel">
        <div className="prakriti-img">
          <AnimatePresence initial={false}>
            <motion.div
              key={d.img}
              className="fill"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Img name={d.img} alt={`${d.name} practice`} position={d.pos} />
            </motion.div>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={d.id}
            className="prakriti-info"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.35 }}
          >
            <Spiral className="prakriti-spiral" width={2.4} />
            <h3>{d.name}</h3>
            <p className="dosha-el">{d.element}</p>
            <ul className="chips">
              {d.traits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="ideal">
              <span>Ideal practice</span>
              {d.practice}
            </p>
            <p className="prakriti-note">We teach multi-style yoga not to confuse, but to liberate: yoga adapted to you.</p>
            <a className="btn btn--gold" href={wa("Namaste! I would like to take the free Prakriti quiz.")} target="_blank" rel="noopener noreferrer">
              Take the free Prakriti quiz <Arrow width={18} height={18} />
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
