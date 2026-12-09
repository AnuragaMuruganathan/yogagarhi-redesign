import Img from "../Img";
import Title from "../Title";
import { Check, Mail, WhatsApp } from "../icons";
import { contact, wa } from "@/lib/content";

const points = [
  "Hatha, Ashtanga and Vinyasa with alignment and safety",
  "Yoga philosophy and Ayurveda foundations",
  "Real teaching skills, not just personal practice",
];

export default function About() {
  return (
    <section id="about" className="frame about">
      <figure className="about-a" data-parallax>
        <Img name="gallery-1" alt="Yogagarhi students at a jungle waterfall" position="50% 55%" />
      </figure>
      <figure className="about-b" data-parallax>
        <Img name="yoga-lifestyle" alt="Tree pose above the misty mountains" position="50% 40%" />
      </figure>
      <figure className="about-c" data-parallax>
        <Img name="living-philosophy" alt="Teacher in meditation in the open shala" position="50% 45%" />
      </figure>
      <div className="about-text">
        <Title>A fortress where yoga is lived</Title>
        <p className="lead" data-reveal>
          Yoga as union, <em>garhi</em> as a fortress. Yogagarhi was founded to preserve the true spirit of yoga: rooted in breath, awareness and
          inner truth.
        </p>
        <ul className="checks" data-reveal>
          {points.map((p) => (
            <li key={p}>
              <Check width={18} height={18} /> {p}
            </li>
          ))}
        </ul>
        <blockquote data-reveal>“Every breath is a step towards freedom, every practice a journey towards wholeness.”</blockquote>
        <div className="row-actions" data-reveal>
          <a className="btn btn--teal" href={wa("Namaste! I am interested in Yoga Teacher Training.")} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={18} height={18} /> WhatsApp us
          </a>
          <a className="btn btn--ghost" href={`mailto:${contact.email}`}>
            <Mail width={18} height={18} /> Email us
          </a>
        </div>
      </div>
    </section>
  );
}
