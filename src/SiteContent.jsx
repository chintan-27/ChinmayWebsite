import { Link } from "react-router-dom";

export const brochure = `${import.meta.env.BASE_URL}Brochure.pdf`;

export function NotFound() {
  return (
    <section className="container page-section">
      <h1>Page not found</h1>
      <p>The page you requested may have moved.</p>
      <Link className="button button-primary" to="/products">Browse products <span aria-hidden="true">→</span></Link>
    </section>
  );
}

export function PageIntro({ label, title, children }) {
  return (
    <header className="page-intro">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
