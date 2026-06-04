import { useState } from "react";
import "./Newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="newsletter reveal-section" data-reveal>
      <div className="container newsletter__inner">
        {/* Decorative purple shape */}
        <div className="newsletter__shape" />

        <h2 className="newsletter__heading">
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter__subtext">
          To make your stay special and even more memorable
        </p>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          {submitted ? (
            <p className="newsletter__success">Thanks for subscribing! 🎉</p>
          ) : (
            <button type="submit" className="newsletter__btn">
              Subscribe Now
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
