import "./Progress.css";

export default function Progress() {
  return (
    <section className="progress reveal-section" data-reveal>
      <div className="container progress__inner">
        {/* Left: image with triangles */}
        <div className="progress__visual">
          <div className="progress__triangle progress__triangle--1" />
          <div className="progress__triangle progress__triangle--2" />
          <div className="progress__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=480&h=480&fit=crop&crop=center"
              alt="Team working"
              className="progress__img"
            />
          </div>
        </div>

        {/* Right: text */}
        <div className="progress__text">
          <h2 className="progress__heading">
            See how we can<br />help you <em>progress</em>
          </h2>
          <p className="progress__body">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#" className="progress__link">
            Read more <span className="progress__link-line" />
          </a>
        </div>
      </div>
    </section>
  );
}
