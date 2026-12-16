import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { About, Gallery, Home } from "./Company.jsx";
import { Catalog, Product } from "./Products.jsx";
import Contact, { contactEmail } from "./Contact.jsx";
import { categories } from "./catalog.js";
import { brochure, NotFound } from "./SiteContent.jsx";
import { imageFor } from "./images.js";
import Photo from "./Photo.jsx";

const navigation = [
  ["/", "Home"],
  ["/about", "About"],
  ["/products", "All Products"],
  ["/photos", "Photos"],
  ["/contact", "Contact us"],
];

const logo = imageFor("src/images/logo/logo.jpg");

function Brand({ inFooter = false }) {
  return (
    <Link className="brand" to="/" aria-label="Siddhivinayak home">
      <Photo className="brand-photo" image={logo} alt="Siddhivinayak Group of Companies" eager={!inFooter} />
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  function closeMenus() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (productsOpen) {
        setProductsOpen(false);
        event.currentTarget.querySelector(".products-toggle").focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector(".menu-toggle").focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false);
    }}>
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav"
          onClick={() => menuOpen ? closeMenus() : setMenuOpen(true)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" className={menuOpen ? "primary-nav open" : "primary-nav"} aria-label="Main navigation">
          {navigation.slice(0, 4).map(([path, label]) => (
            <NavLink key={path} to={path} end onClick={closeMenus}>{label}</NavLink>
          ))}
          <div className="products-menu">
            <button className="products-toggle" type="button" aria-expanded={productsOpen}
              aria-controls="product-menu" onClick={() => setProductsOpen(!productsOpen)}>
              Products <span aria-hidden="true">▾</span>
            </button>
            <div className="product-menu-panel" id="product-menu" hidden={!productsOpen}>
              {categories.map((category) => (
                <div key={category.name}>
                  <Link className="category-link" to={category.path} onClick={closeMenus}>{category.name}</Link>
                  <ul>
                    {category.products.map((product) => (
                      <li key={product.path}><Link to={product.path} onClick={closeMenus}>{product.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <NavLink to="/contact" end onClick={closeMenus}>Contact us</NavLink>
          <a className="button header-action" href={brochure} download onClick={closeMenus}>
            Catalogue <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Brand inFooter /><p>Copper and copper alloy products.<br />Established in 1979 in Maharashtra, India.</p></div>
        <div><h2>Explore</h2>{navigation.slice(1).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}</div>
        <div><h2>Materials</h2>{categories.map((category) => <Link key={category.name} to={category.path}>{category.label}</Link>)}</div>
        <div><h2>Get in touch</h2><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href="tel:+919324674547">+91 93246 74547</a><a href={brochure} download>Download brochure ↓</a></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Siddhivinayak Group of Companies</div>
    </footer>
  );
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content").focus();
      }}>Skip to content</a>
      <Header key={pathname} />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Catalog />} />
          <Route path="/listproducts/:type" element={<Catalog />} />
          <Route path="/products/:type/:product" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/photos" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
