import "./Testimonial.css";

const leftPhotos = [
  { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face", alt: "Customer 1" },
  { src: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=80&h=80&fit=crop&crop=face", alt: "Customer 2" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face", alt: "Customer 3" },
];

const rightPhotos = [
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face", alt: "Customer 4", large: true },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", alt: "Customer 5" },
  { src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=face", alt: "Customer 6", large: true },
];

export default function Testimonial() {
  return (
    <section className="testimonial reveal-section" data-reveal>
      <div className="container testimonial__inner">
        {/* Left floating portraits */}
        <div className="testimonial__portraits testimonial__portraits--left">
          {leftPhotos.map((p, i) => (
            <div key={i} className="testimonial__portrait-wrap">
              <img src={p.src} alt={p.alt} />
            </div>
          ))}
        </div>

        {/* Center content */}
        <div className="testimonial__center">
          <h2 className="testimonial__heading">
            What our customer<br />
            says <span className="underline-wave">About Us</span>
          </h2>
          <div className="testimonial__quote-wrap">
            <span className="testimonial__quote-mark testimonial__quote-mark--open">"</span>
            <blockquote className="testimonial__quote">
              Elementum delivered the site with inthe timeline
              as they requested. Inthe end, the client found a 50%
              increase in traffic with in days since its launch. They
              also had an impressive ability to use technologies that
              the company hasn't used, which have also proved to
              be easy to use and reliable
            </blockquote>
            <span className="testimonial__quote-mark testimonial__quote-mark--close">"</span>
          </div>
        </div>

        {/* Right floating portraits */}
        <div className="testimonial__portraits testimonial__portraits--right">
          {rightPhotos.map((p, i) => (
            <div key={i} className={`testimonial__portrait-wrap ${p.large ? "testimonial__portrait-wrap--large" : ""}`}>
              <img src={p.src} alt={p.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
