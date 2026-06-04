import "./About.css";

export default function About() {
  return (
    <section className="about reveal-section" data-reveal>
      <div className="container about__inner">
        {/* Left: text */}
        <div className="about__text">
          <h2 className="about__heading">
            <span className="underline-wave">Tomorrow</span> should<br />
            be better than <span className="about__heading--yellow">today</span>
          </h2>
          <p className="about__body">
            We are a team of strategists, designers communicators, researchers.
            Together, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#" className="about__link">
            Read more <span className="about__link-arrow">›</span>
          </a>
        </div>

        {/* Right: image with decorative triangle */}
        <div className="about__visual">
          <div className="about__triangle about__triangle--top-right" />
          <div className="about__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=480&h=480&fit=crop&crop=center"
              alt="Team meeting"
              className="about__img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
