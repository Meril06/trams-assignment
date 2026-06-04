import "./Hero.css";

const teamMembers = [
  { id: 1, src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face", alt: "Team member 1", size: "sm", pos: "pos-1" },
  { id: 2, src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face", alt: "Team member 2", size: "lg", pos: "pos-2" },
  { id: 3, src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=130&h=130&fit=crop&crop=face", alt: "Team member 3", size: "md", pos: "pos-3" },
  { id: 4, src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=140&h=140&fit=crop&crop=face", alt: "Team member 4", size: "md", pos: "pos-4" },
  { id: 5, src: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=face", alt: "Team member 5", size: "sm", pos: "pos-5" },
  { id: 6, src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face", alt: "Team member 6", size: "lg", pos: "pos-6" },
];

export default function Hero() {
  return (
    <section className="hero reveal-section" data-reveal>
      <div className="container hero__inner">
        {/* Decorative shapes */}
        <div className="hero__shape hero__shape--purple" />
        <div className="hero__shape hero__shape--squiggle" />

        {/* Heading */}
        <div className="hero__heading-wrap">
          <h1 className="hero__heading">
            The <span className="highlight-yellow underline-wave">thinkers</span> and<br />
            doers were <span className="highlight-pink">changing</span><br />
            the <span className="highlight-green">status</span> Quo with
          </h1>
        </div>

        {/* Subtext */}
        <p className="hero__subtext">
          We are a team of strategists, designers communicators, researchers. Together,<br />
          we belive that progress only highpappens when you refuse to play things safe.
        </p>

        {/* Floating team photos */}
        <div className="hero__photos">
          {teamMembers.map((m) => (
            <div key={m.id} className={`hero__photo-wrap hero__photo-wrap--${m.size} ${m.pos}`}>
              <img src={m.src} alt={m.alt} className="hero__photo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
