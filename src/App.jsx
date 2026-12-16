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

function Brand({ inFooter = false, onClick }) {
  return (
    <Link className="brand" to="/" aria-label="Siddhivinayak home" onClick={onClick}>
      <Photo className="brand-photo" image={logo} alt="Siddhivinayak Group of Companies" eager={!inFooter} />
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productMenu, setProductMenu] = useState(null);
  const productsOpen = productMenu !== null;

  function closeMenus() {
    setMenuOpen(false);
    setProductMenu(null);
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (productsOpen) {
        setProductMenu(null);
        event.currentTarget.querySelector(".products-toggle").focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector(".menu-toggle").focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setProductMenu(null);
    }}>
      <div className="container header-inner">
        <Brand onClick={closeMenus} />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav"
          onClick={() => menuOpen ? closeMenus() : setMenuOpen(true)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" className={menuOpen ? "primary-nav open" : "primary-nav"} aria-label="Main navigation">
          {navigation.slice(0, 4).map(([path, label]) => (
            <NavLink key={path} to={path} end onClick={closeMenus}>{label}</NavLink>
          ))}
          <div className="products-menu"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia?.("(min-width: 1025px)").matches) {
                setProductMenu((current) => current ?? "hover");
              }
            }}
            onPointerLeave={() => setProductMenu((current) => current === "hover" ? null : current)}
          >
            <button className="products-toggle" type="button" aria-expanded={productsOpen}
              aria-controls="product-menu" onClick={() => setProductMenu(productMenu === "button" ? null : "button")}>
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
        <div><h2>Siddhivinayak Group of Companies</h2><Brand inFooter /></div>
        <div>
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">About</Link>
          <Link to="/photos">Photos</Link>
        </div>
        <div><h2>Our Products</h2>{categories.map((category) => <Link key={category.name} to={category.path}>{category.name === "Sheets" || category.name === "Other Products" ? category.name : category.label}</Link>)}</div>
        <div><h2>Get in touch</h2><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href="tel:+919324674547">+91 93246 74547</a><a href={brochure} download>Download brochure ↓</a></div>
      </div>
      <div className="container footer-bottom">Copyright © {new Date().getFullYear()} Siddhivinayak. All rights reserved.</div>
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
