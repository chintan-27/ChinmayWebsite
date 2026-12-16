import { Link } from "react-router-dom";

export const brochure = `${import.meta.env.BASE_URL}Brochure.pdf`;

export function NotFound() {
  return (
    <section className="container page-section not-found">
      <div className="not-found-art" aria-hidden="true">
        <span>4</span>
        <span className="not-found-gears">
          {["primary", "secondary"].map((size) => (
            <span className={`not-found-gear ${size}`} key={size}>
              {[0, 45, 90, 135].map((angle) => <span key={angle} style={{ rotate: `${angle}deg` }} />)}
            </span>
          ))}
        </span>
        <span>4</span>
      </div>
      <h1>Uh Oh! Page not found!</h1>
      <Link className="button button-primary" to="/products">Browse products <span aria-hidden="true">→</span></Link>
    </section>
  );
}

export function PageIntro({ title }) {
  return <h1 className="center-title">{title}</h1>;
}
