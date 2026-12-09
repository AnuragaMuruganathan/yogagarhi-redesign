"use client";

import { useEffect, useRef, useState } from "react";
import Title from "../Title";
import Img from "../Img";
import { contact, courses, wa } from "@/lib/content";
import { Mail, Phone, Pin, WhatsApp } from "../icons";

const options = [...courses.map((c) => c.title), "Yoga retreat", "Free Pre-TTC programme", "Not sure yet"];

export default function Contact() {
  const [course, setCourse] = useState(options[1]);
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  // "Enquire" buttons on the course cards preselect their course.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-course]");
      if (el?.dataset.course) setCourse(el.dataset.course);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    if (!name) {
      setError("Please add your name.");
      nameRef.current?.focus();
      return;
    }
    setError("");
    const lines = [
      `Namaste! I am ${name}.`,
      `I am interested in: ${course}.`,
      f.get("campus") ? `Campus: ${f.get("campus")}.` : "",
      f.get("message") ? String(f.get("message")) : "",
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="frame contact last">
      <figure className="contact-img" data-parallax>
        <Img name="post-support-4" alt="Yogagarhi students sharing a meal in the garden" position="50% 45%" />
      </figure>
      <div className="contact-info">
        <Title>Begin your journey</Title>
        <p className="lead" data-reveal>
          Tell us what you are looking for. We reply within 24 hours, honestly.
        </p>
        <ul className="contact-list" data-reveal>
          <li>
            <Phone width={18} height={18} />
            <a href={contact.phoneHref}>{contact.phone}</a>
          </li>
          <li>
            <Mail width={18} height={18} />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <Pin width={18} height={18} />
            <a href={contact.baliMap} target="_blank" rel="noopener noreferrer">
              {contact.bali}
            </a>
          </li>
          <li>
            <Pin width={18} height={18} />
            <a href={contact.rishikeshMap} target="_blank" rel="noopener noreferrer">
              {contact.rishikesh}
            </a>
          </li>
        </ul>
      </div>
      <form className="enquiry" onSubmit={submit} noValidate data-reveal>
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input ref={nameRef} id="f-name" name="name" autoComplete="name" required aria-invalid={!!error} aria-describedby={error ? "f-err" : undefined} />
          {error && (
            <span className="field-error" id="f-err" role="alert">
              {error}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="f-course">Programme</label>
          <select id="f-course" name="course" value={course} onChange={(e) => setCourse(e.target.value)}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-campus">Campus</label>
          <select id="f-campus" name="campus" defaultValue="Bali">
            <option>Bali</option>
            <option>Rishikesh</option>
            <option>Varkala</option>
          </select>
        </div>
        <div className="field field--wide">
          <label htmlFor="f-msg">Message</label>
          <textarea id="f-msg" name="message" rows={3} placeholder="Preferred dates, questions…" />
        </div>
        <div className="field--wide enquiry-actions">
          <button type="submit" className="btn btn--teal">
            <WhatsApp width={18} height={18} /> Send on WhatsApp
          </button>
          <a className="btn btn--ghost" href={`mailto:${contact.email}?subject=${encodeURIComponent("Yoga teacher training enquiry")}`}>
            <Mail width={18} height={18} /> Email instead
          </a>
        </div>
      </form>
    </section>
  );
}
