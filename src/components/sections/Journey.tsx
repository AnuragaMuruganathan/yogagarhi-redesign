"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Title from "../Title";
import { stages } from "@/lib/content";
import { Book, Compass, Leaf, Users } from "../icons";

const icons = [Leaf, Compass, Book, Users];
type Key = keyof typeof stages;

export default function Journey() {
  const [k, setK] = useState<Key>("before");
  const s = stages[k];
  return (
    <section id="journey" className="frame journey">
      <div className="journey-text">
        <Title>Support before and after your training</Title>
        <p className="lead" data-reveal>
          Most schools say goodbye on graduation day. We start weeks earlier and stay with you long after.
        </p>
        <div className="switch" role="tablist" aria-label="Journey stage" data-reveal>
          {(Object.keys(stages) as Key[]).map((key) => (
            <button key={key} role="tab" aria-selected={k === key} className={k === key ? "is-on" : undefined} onClick={() => setK(key)}>
              {k === key && <motion.span layoutId="switch-pill" className="switch-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="switch-label">{stages[key].label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={k}
            className="journey-panel"
            role="tabpanel"
            aria-label={stages[k].label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
          <ul className="journey-list">
            {s.items.map((it, n) => {
              const Icon = icons[n];
              return (
                <li key={it.t}>
                  <Icon width={22} height={22} />
                  <div>
                    <h3>{it.t}</h3>
                    <p>{it.d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="journey-media">
        {s.imgs.map((im, n) => (
          <div className="journey-img" key={n}>
            <AnimatePresence initial={false}>
              <motion.div
                key={im.name}
                className="fill"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: n * 0.08 }}
              >
                <Img name={im.name} alt={im.alt} position={im.pos} />
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
