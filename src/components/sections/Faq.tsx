"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Title from "../Title";
import { faqs, wa } from "@/lib/content";
import { Plus, WhatsApp } from "../icons";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="frame faq">
      <div className="faq-list">
        <Title>Questions, answered</Title>
        <div className="accordion" data-reveal>
          {faqs.map((f, k) => {
            const on = open === k;
            return (
              <div className={`acc ${on ? "is-on" : ""}`} key={f.q}>
                <h3>
                  <button aria-expanded={on} aria-controls={`faq-${k}`} id={`faq-q-${k}`} onClick={() => setOpen(on ? -1 : k)}>
                    {f.q}
                    <Plus width={20} height={20} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-${k}`}
                      role="region"
                      aria-labelledby={`faq-q-${k}`}
                      className="acc-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="faq-more" data-reveal>
          <p>Have more questions about courses, dates or travel?</p>
          <a className="btn btn--ghost" href={wa("Namaste! I have a question about the training.")} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={18} height={18} /> Ask us directly
          </a>
        </div>
      </div>
      <div className="faq-cta" data-parallax>
        <Img name="webinar-background" sizes="(min-width: 1024px) 90vw, 200vw" alt="Meditation at sunrise between Balinese temple gates" position="50% 55%" />
        <div className="faq-plate" data-reveal>
          <h3>Still not sure? Join our free orientation webinar</h3>
          <p>Meet the teachers and ask anything before you decide.</p>
          <div className="row-actions">
            <a className="btn btn--gold" href={wa("Namaste! I would like to register for the free orientation webinar.")} target="_blank" rel="noopener noreferrer">
              <WhatsApp width={18} height={18} /> Register free
            </a>
            <a className="btn btn--light" href="#contact">
              Apply now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
