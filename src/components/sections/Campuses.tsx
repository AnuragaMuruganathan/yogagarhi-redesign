"use client";

import { useState } from "react";
import Img from "../Img";
import Title from "../Title";
import { campuses, wa } from "@/lib/content";
import { Pin, WhatsApp } from "../icons";

export default function Campuses() {
  const [active, setActive] = useState("bali");
  return (
    <section id="campuses" className="frame campuses">
      <div className="campuses-intro">
        <Title>Three campuses, one lineage</Title>
        <p className="lead" data-reveal>
          The same Himalayan teaching, in the jungle of Bali, by the Ganges in Rishikesh and on the cliffs of Varkala.
        </p>
        <div className="campus-tabs" role="tablist" aria-label="Campuses" data-reveal>
          {campuses.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              aria-controls={`campus-${c.id}`}
              className={active === c.id ? "is-on" : undefined}
              onClick={() => setActive(c.id)}
            >
              <Pin width={18} height={18} /> {c.name}
            </button>
          ))}
        </div>
        <a className="btn btn--teal" href={wa("Namaste! Please help me choose the right campus and programme.")} target="_blank" rel="noopener noreferrer" data-reveal>
          <WhatsApp width={18} height={18} /> Talk to a counsellor
        </a>
      </div>
      <div className="campus-panels">
        {campuses.map((c) => {
          const on = active === c.id;
          return (
            <div key={c.id} id={`campus-${c.id}`} className={`campus ${on ? "is-on" : ""}`} onMouseEnter={() => setActive(c.id)}>
              <div className="campus-media">
                <Img name={c.img} alt={`${c.name} campus surroundings`} sizes="(min-width: 1024px) 50vw, 100vw" position={c.pos} />
              </div>
              <div className="campus-body">
                {!on && (
                  <button className="campus-label" onClick={() => setActive(c.id)} aria-label={`Show the ${c.name} campus`}>
                    {c.name}
                  </button>
                )}
                <div className="campus-plate" role="tabpanel" aria-label={`${c.name} campus`}>
                  <h3>{c.name}</h3>
                  <p className="campus-region">{c.region}</p>
                  <p>{c.text}</p>
                  <p className="campus-offer">{c.offer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
