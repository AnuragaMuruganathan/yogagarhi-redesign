import Img from "../Img";
import Title from "../Title";
import { teachers, wa } from "@/lib/content";
import { WhatsApp } from "../icons";

const creds = ["E-RYT 500", "Master in Yoga", "18+ years of practice", "2000+ students trained", "Yoga therapy for the Indian Army"];

export default function Teachers() {
  return (
    <section id="teachers" className="frame teachers">
      <figure className="founder-img" data-parallax>
        <Img name="founder-image" alt="Yogacharya Sachin, founder of Yogagarhi" position="50% 25%" />
      </figure>
      <div className="founder-text">
        <Title>Yogacharya Sachin</Title>
        <p className="founder-role" data-reveal>
          Founder &amp; lead teacher
        </p>
        <ul className="creds" data-reveal>
          {creds.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p data-reveal>
          After years in teacher training schools, he saw yoga taught with technical precision but without its living essence. Yogagarhi was his
          answer.
        </p>
        <blockquote data-reveal>“Yoga was not found in a single moment; it revealed itself slowly, through experience and inner silence.”</blockquote>
        <a className="btn btn--teal" href={wa("Namaste! I would like to speak with Yogacharya Sachin about the training.")} target="_blank" rel="noopener noreferrer" data-reveal>
          <WhatsApp width={18} height={18} /> Speak with our teachers
        </a>
      </div>
      <div className="team">
        {teachers.map((t) => (
          <figure className="teacher" key={t.name} data-reveal>
            <div className="teacher-img">
              <Img name={t.img} alt={t.name} position={t.pos} />
            </div>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
        <div className="teacher teacher--note" data-reveal>
          <p>A team of practitioners, scholars and healers, carrying lineage knowledge passed down through generations.</p>
          <a className="btn" href="#contact">
            Meet us on a call
          </a>
        </div>
      </div>
    </section>
  );
}
