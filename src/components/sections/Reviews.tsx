import Img from "../Img";
import Title from "../Title";
import { contact, reviews } from "@/lib/content";
import { Arrow, Star } from "../icons";

function Card({ r }: { r: (typeof reviews)[number] }) {
  return (
    <figure className="review">
      <div className="review-top">
        <span className="avatar" aria-hidden="true">
          {r.n[0]}
        </span>
        <figcaption>
          <strong>{r.n}</strong>
          <span>{r.c}</span>
        </figcaption>
        <span className="stars" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((k) => (
            <Star key={k} width={15} height={15} />
          ))}
        </span>
      </div>
      <blockquote>“{r.t}”</blockquote>
    </figure>
  );
}

export default function Reviews() {
  const rotate = (k: number) => [...reviews.slice(k), ...reviews.slice(0, k)];
  const rows = [rotate(0), rotate(2), rotate(4)];
  return (
    <section id="reviews" className="frame reviews">
      <div className="reviews-intro">
        <Title>What our students say</Title>
        <div className="google" data-reveal>
          <span className="google-score">5.0</span>
          <span>
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} width={16} height={16} />
              ))}
            </span>
            From 100+ Google reviews
          </span>
        </div>
        <a className="btn btn--ghost" href={contact.google} target="_blank" rel="noopener noreferrer" data-reveal>
          Read them on Google <Arrow width={18} height={18} />
        </a>
        <figure className="reviews-img" data-parallax>
          <Img name="ceremony" alt="Graduates in white with marigold garlands" position="50% 30%" />
        </figure>
      </div>
      <div className="marquees">
        {rows.map((row, n) => (
          <div className={`marquee ${n === 1 ? "marquee--rev" : ""}`} key={n} aria-hidden={n > 0 ? true : undefined}>
            <div className="marquee-track">
              {[...row, ...row].map((r, k) => (
                <div key={k} aria-hidden={k >= row.length ? true : undefined}>
                  <Card r={r} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
