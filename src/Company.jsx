import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { categories, gallery } from "./catalog.js";
import { brochure, PageIntro } from "./SiteContent.jsx";
import { heroSizes, imageFor } from "./images.js";
import { EnquiryForm } from "./Contact.jsx";
import Photo from "./Photo.jsx";

const workshop = imageFor("src/aboutpage/img.jpg");
const slides = [
  {
    title: "High Quality Copper And Brass Pipes Manufacturer in India",
    description: "Siddhivinayak Group of Companies manufactures copper and brass pipes for Indian and international markets.",
    image: imageFor("src/images/brass pipes.jpg"),
  },
  {
    title: "Manufacturer of copper pipes up to 12-inch OD",
    description: "Explore our range of copper pipes and tubes.",
    image: imageFor("src/images/Square Pipes.jpg"),
  },
  {
    title: "Manufacturer of brass pipes in all shapes",
    description: "Our brass range includes round and square pipes.",
    image: imageFor("src/images/sq-brass.jpg"),
  },
  {
    title: "Copper anodes and other copper products",
    description: "Contact us about copper products and customer-specific requirements.",
    image: imageFor("src/images/Copper Busbars, Strips, Sheets & Flats.jpg"),
  },
];

const collage = [
  ["1", "Copper rods"],
  ["2", "Copper sheets"],
  ["3", "Metal drilling"],
  ["4", "Metal surface"],
];

const industries = [
  ["aa", "Oil and gas"],
  ["bb", "Construction"],
  ["cc", "Power plants"],
  ["dd", "Chemical industry"],
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (!isPlaying || hovered) return;

    const interval = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 20_000);
    return () => window.clearInterval(interval);
  }, [index, isPlaying, hovered]);

  function move(offset) {
    setIsPlaying(false);
    setIndex((current) => (current + offset + slides.length) % slides.length);
  }

  return (
    <section
      className="hero"
      aria-label="Featured products"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (!event.target.classList.contains("hero-playback")) setIsPlaying(false);
      }}
    >
      <div className="hero-frame">
        <Photo image={slide.image} className="hero-image" priority={index === 0} eager sizes={heroSizes} key={index} />
        <div className="hero-copy" aria-live={isPlaying ? "off" : "polite"}>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <Link className="button button-primary" to="/contact">Contact us <span aria-hidden="true">→</span></Link>
        </div>
        <button className="hero-arrow previous" type="button" onClick={() => move(-1)} aria-label="Previous featured product">‹</button>
        <button className="hero-arrow next" type="button" onClick={() => move(1)} aria-label="Next featured product">›</button>
      </div>
      <button className="hero-playback" type="button" onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? "Pause slideshow" : "Play slideshow"}
      </button>
    </section>
  );
}

function FeaturedProducts() {
  const [category, setCategory] = useState(categories[0]);
  const rail = useRef(null);

  function select(next) {
    setCategory(next);
    rail.current.scrollLeft = 0;
  }

  function scroll(direction) {
    rail.current.scrollBy({ left: direction * rail.current.clientWidth, behavior: "instant" });
  }

  return (
    <section className="featured-products page-section" aria-labelledby="featured-heading">
      <div className="container">
        <h2 className="center-title" id="featured-heading">Our Products</h2>
        <div className="category-picker" role="group" aria-label="Product categories">
          {categories.map((item) => (
            <button key={item.name} type="button" aria-pressed={item === category} onClick={() => select(item)}>{item.name}</button>
          ))}
        </div>
        <div className="featured-rail" ref={rail}>
          {category.products.map((product) => (
            <Link to={product.path} key={product.path} className="product-card">
              <Photo image={product.image} />
              <div><p className="eyebrow">{category.name}</p><h3>{product.name}</h3><span className="text-link">Product details →</span></div>
            </Link>
          ))}
        </div>
        <div className="featured-controls">
          <button type="button" className="button button-outline" onClick={() => scroll(-1)} aria-label="Previous products">←</button>
          <Link className="text-link" to={category.path}>View all {category.name.toLowerCase()} <span aria-hidden="true">→</span></Link>
          <button type="button" className="button button-outline" onClick={() => scroll(1)} aria-label="Next products">→</button>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <section className="container page-section company-preview">
        <div className="about-collage">
          {collage.map(([file, name]) => <Photo key={file} image={imageFor(`src/section4/about-img/${file}.jpg`)} alt={name} />)}
        </div>
        <div>
          <h2>Siddhivinayak Group of Companies</h2>
          <p>Established in 1979, we manufacture copper and copper alloy products for Indian and international customers.</p>
          <p>Our products meet applicable IS, BS, DIN, ASTM and JIS standards and customer-specific requirements.</p>
          <Link className="button button-primary" to="/about">Read more <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="container page-section" aria-labelledby="industries-heading">
        <h2 className="center-title" id="industries-heading">Industries We Serve</h2>
        <div className="industry-grid">
          {industries.map(([file, name]) => (
            <figure key={file}><Photo image={imageFor(`src/section5/images/${file}.jpg`)} /><figcaption>{name}</figcaption></figure>
          ))}
        </div>
      </section>
      <section className="enquiry-band page-section" aria-labelledby="home-enquiry">
        <div className="container">
          <h2 className="center-title" id="home-enquiry">Get In Touch</h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <section className="container page-section">
      <PageIntro label="Our company" title="About Siddhivinayak">
        A manufacturer of copper and copper alloys since 1979.
      </PageIntro>
      <div className="company-preview">
        <Photo image={workshop} alt="Machining tool working a metal surface" eager />
        <div>
          <h2>Manufacturing and quality</h2>
          <p>We serve Indian and international customers with copper, brass and copper alloy products. Our products are manufactured to applicable IS, BS, DIN, ASTM and JIS standards and to customer specifications.</p>
          <p>We use in-house laboratories to check electrical, mechanical and chemical requirements during production. We continue to update machinery and processes to improve precision and reduce waste.</p>
          <div className="actions">
            <Link className="button button-primary" to="/contact">Contact our team</Link>
            <a className="button button-outline" href={brochure} download>Download brochure ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="container page-section">
      <PageIntro title="Our Product Photos" />
      <div className="gallery-grid">
        {gallery.map(({ image, name }) => (
          <figure key={image.url}>
            <a href={image.url} target="_blank" rel="noreferrer" aria-label={`View photo of ${name}`}>
              <Photo image={image} alt={name} />
            </a>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
