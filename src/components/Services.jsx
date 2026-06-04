import "./Services.css";

const services = [
  {
    id: 1,
    tag: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    id: 2,
    tag: "The hanger US Air force digital experimentsl",
    title: "We talk about our weight",
  },
  {
    id: 3,
    tag: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

export default function Services() {
  return (
    <section className="services reveal-section" data-reveal>
      <div className="container">
        {/* Header */}
        <div className="services__header">
          <h2 className="services__heading">
            What we <span className="highlight-green">can</span><br />
            offer you!
          </h2>
          {/* Decorative squiggle */}
          <svg className="services__squiggle" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30 Q50 0 100 30 Q150 60 200 30" stroke="#e8453c" strokeWidth="2" fill="none"/>
          </svg>
        </div>

        {/* List */}
        <div className="services__list">
          {services.map((svc) => (
            <div key={svc.id} className="services__item">
              <p className="services__tag">{svc.tag}</p>
              <h3 className="services__title">{svc.title}</h3>
              <button className="services__arrow" aria-label={`Learn about ${svc.title}`}>
                <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
