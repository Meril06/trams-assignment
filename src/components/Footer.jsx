import "./Footer.css";

const footerCols = [
  {
    title: "Company",
    links: ["Home", "About", "Studio", "Service", "Blog"],
  },
  {
    title: "Terms & Policies",
    links: ["Privacy Policy", "Terms & Conditions", "Custom", "Accessibility"],
  },
  {
    title: "Follow Us",
    links: ["Instagram", "LinkedIn", "YouTube", "Twitter"],
  },
  {
    title: "Terms & Policies",
    isAddress: true,
    address: "14996 Flatlande, STE 2D Chicago, IL 63897",
    phone: "(123-456)91000",
    email: "info@elementum.com",
  },
];

export default function Footer() {
  return (
    <footer className="footer reveal-section" data-reveal>
      <div className="container">
        <div className="footer__divider" />
        <div className="footer__grid">
          {footerCols.map((col, i) => (
            <div key={i} className="footer__col">
              <h4 className="footer__col-title">{col.title}</h4>
              {col.isAddress ? (
                <div className="footer__address">
                  <p>{col.address}</p>
                  <p className="footer__address-phone">{col.phone}</p>
                  <a href={`mailto:${col.email}`} className="footer__address-email">{col.email}</a>
                </div>
              ) : (
                <ul className="footer__links">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__link">{link}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="footer__divider" />
        <p className="footer__copy">©2021 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}
