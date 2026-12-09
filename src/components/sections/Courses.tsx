import Img from "../Img";
import Title from "../Title";
import Spiral from "../Spiral";
import { courses } from "@/lib/content";
import { Arrow } from "../icons";

export default function Courses() {
  return (
    <section id="courses" className="frame courses dark">
      <div className="courses-intro">
        <Title>Yoga teacher training courses</Title>
        <p className="lead" data-reveal>
          Residential Yoga Alliance courses in Bali, Rishikesh and Varkala. Small groups of 8–10 students.
        </p>
        <p className="courses-perk" data-reveal>
          Professional photoshoot, temple tour, airport pick-up and cultural activities included free.
        </p>
        <Spiral className="courses-spiral" />
      </div>
      {courses.map((c) => (
        <article className={`course ${c.popular ? "course--popular" : ""}`} key={c.hours} data-reveal>
          <div className="course-img">
            <Img name={c.img} alt={`${c.title} at Yogagarhi`} position={c.pos} />
            {c.popular && <span className="badge">Most popular</span>}
          </div>
          <div className="course-body">
            <h3>{c.title}</h3>
            <div className="chips">
              <span>{c.days}</span>
              <span>{c.level}</span>
            </div>
            <p>{c.text}</p>
            <div className="course-foot">
              <p className="price">
                <small>From</small> {c.price}
              </p>
              <a className="btn btn--gold" href={`#contact`} data-course={c.title}>
                Enquire <Arrow width={18} height={18} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
