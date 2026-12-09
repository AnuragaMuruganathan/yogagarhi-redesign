import Img from "../Img";
import Title from "../Title";
import { method } from "@/lib/content";
import Spiral from "../Spiral";
import { Book, Compass } from "../icons";

const noteIcon = (n: number) =>
  n === 1 ? <Spiral className="note-spiral" width={3} /> : n === 3 ? <Book width={30} height={30} /> : <Compass width={30} height={30} />;

export default function Method() {
  return (
    <section id="method" className="frame method">
      <div className="bento-tile method-head" data-reveal>
        <Title>Inside the course</Title>
        <p className="lead">Classical depth, taught for the way you will really teach.</p>
      </div>
      {method.map((m, n) =>
        m.img ? (
          <figure className={`bento-tile method-img m${n}`} key={m.t} data-reveal data-parallax>
            <Img name={m.img} alt={m.t} position={m.pos} />
            <figcaption>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </figcaption>
          </figure>
        ) : (
          <div className={`bento-tile method-note m${n}`} key={m.t} data-reveal>
            <span className="note-icon">{noteIcon(n)}</span>
            <div>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </div>
          </div>
        ),
      )}
    </section>
  );
}
