import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categories, gallery } from "./catalog.js";
import { brochure, PageIntro } from "./SiteContent.jsx";
import { heroSizes, imageFor } from "./images.js";
import { EnquiryForm, enquiryIntro } from "./Contact.jsx";
import Photo from "./Photo.jsx";
import PhotoRail from "./PhotoRail.jsx";

const workshop = imageFor("src/aboutpage/img.jpg");
const slides = [
  {
    title: "High Quality Copper And Brass Pipes Manufacturer in India",
    description: "SIDDHIVINAYAK Group of companies is India’s leading Copper and Brass Pipes Manufacturer",
    image: imageFor("src/images/brass pipes.jpg"),
  },
  {
    title: "Manufacturer of copper pipes up to 12-inch OD",
    description: "Pipes of all shapes SQUARE, TRIANGLE, CIRCLE, etc.",
    image: imageFor("src/images/Square Pipes.jpg"),
  },
  {
    title: "Manufacturer of brass pipes in all shapes",
    description: "Pipes of all shapes SQUARE, TRIANGLE, CIRCLE, etc. up to 12 inch OD",
    image: imageFor("src/images/sq-brass.jpg"),
  },
  {
    title: "India’s Renowned Copper Anodes Manufacturer",
    description: "SIDDHIVINAYAK Group of companies is India’s leading Copper Anodes Manufacturer",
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
  ["aa", "Oil And Gas"],
  ["bb", "Construction"],
  ["cc", "Power Plant"],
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

  return (
    <section className="featured-products page-section" aria-labelledby="featured-heading">
      <div className="container">
        <h2 className="center-title" id="featured-heading">Our Products</h2>
        <div className="category-picker" role="group" aria-label="Product categories">
          {categories.map((item) => (
            <button key={item.name} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item.name}</button>
          ))}
        </div>
        <PhotoRail
          key={category.name}
          label="Products in this category"
          link={<Link className="text-link" to={category.path}>View All <span aria-hidden="true">→</span></Link>}
        >
          {category.products.map((product) => (
            <Link to={product.path} key={product.path} className="product-card">
              <Photo image={product.image} />
              <div><p className="eyebrow">{category.name}</p><h3>{product.name}</h3><span className="text-link">Product details →</span></div>
            </Link>
          ))}
        </PhotoRail>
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
          <p>We are a leading name in Copper &amp; Copper Base Alloys Industry. We have a successful history in manufacturing quality products for India as well as international market. Our reputation is built on their clients satisfaction and quality dedication.</p>
          <p>All of our copper and copper alloy products meet the applicable IS, BS, DIN, ASTM, and JIS standards, as well as customer-specific requirements.</p>
          <Link className="button button-primary" to="/about">Read more <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="container page-section" aria-labelledby="industries-heading">
        <h2 className="center-title" id="industries-heading">List of Industries</h2>
        <p className="section-intro">List of Industries we serve.</p>
        <div className="industry-grid">
          {industries.map(([file, name]) => (
            <figure key={file}><Photo image={imageFor(`src/section5/images/${file}.jpg`)} /><figcaption>{name}</figcaption></figure>
          ))}
        </div>
      </section>
      <section className="enquiry-band page-section" aria-labelledby="home-enquiry">
        <div className="container">
          <h2 className="center-title" id="home-enquiry">Get In Touch</h2>
          <p className="section-intro">{enquiryIntro}</p>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <article className="container page-section about-page">
      <h1 className="center-title">About Us</h1>
      <div className="company-preview about-overview">
        <Photo image={workshop} alt="Metal work" eager />
        <div>
          <h2>About Siddhivinayak Group of Companies</h2>
          <p className="about-subtitle">Premier brand in the Copper and Copper Base Alloys Sector – Estd. 1979</p>
          <p>
            We are a leading name in the copper and copper alloy industry. We
            have a successful history in manufacturing quality products for the
            Indian as well as the international market. Our reputation is built
            on customer satisfaction and dedication to quality.
          </p>
          <p>
            All of our copper and copper alloy products comply with applicable
            IS, BS, DIN, ASTM and JIS standards, as well as specific customer
            requirements. Our facility includes all essential machinery,
            in-house laboratories and testing facilities to ensure products meet
            electrical, mechanical and chemical quality requirements at every
            stage of production.
          </p>
          <h3>Technology</h3>
          <p>
            The production process that we have established uses the latest
            technologies for all of our production processes, creating high
            efficiency in our working system. We use the most advanced machinery
            for all of our production processes and have all our systems with
            high-quality precision. Continuously updating our machines and
            processes helps us produce high-quality products, reduce waste, meet
            environmental standards, increase productivity and manufacture
            products without any possibility of error. We always strive to meet
            every customer's needs and maintain precision in all the products we
            offer.
          </p>
          <div className="actions">
            <Link className="button button-primary" to="/contact">Contact our team</Link>
            <a className="button button-outline" href={brochure} download>Download brochure ↓</a>
          </div>
        </div>
      </div>
      <div className="about-principles">
        <section>
          <h2>Our Mission</h2>
          <p>
            Our mission is to constantly rise to improve the satisfaction of
            every customer associated with our business. Our mission is to
            provide consumers worldwide with affordable, high-quality products
            that meet customers’ standards for copper, copper alloys and brass
            tubes. We believe the industry will thrive in the future with
            high-quality products.
          </p>
        </section>
        <div>
          <section>
            <h2>Our Vision</h2>
            <p>Our dream is to be the invincible leader of the global Metal industry.</p>
          </section>
          <section>
            <h2>Our Values</h2>
            <p>
              We are a scrupulous company that operates on values, which glorify
              our goal to win the market competition by indulging in the right
              doings.
            </p>
          </section>
        </div>
      </div>
      <dl className="about-figures" aria-label="Company figures">
        <div><dt>Products</dt><dd>50+</dd></div>
        <div><dt>Satisfied Customers</dt><dd>200+</dd></div>
        <div><dt>Projects Completed</dt><dd>350+</dd></div>
        <div><dt>Years of Experience</dt><dd>43+</dd></div>
      </dl>
    </article>
  );
}

export function Gallery() {
  return (
    <section className="container page-section">
      <PageIntro title="Our Product Photos" />
      <div className="gallery-stack">
        {gallery.map(({ image, name }) => (
          <figure key={image.url} style={{ "--gallery-width": `${25 * image.width / image.height}rem` }}>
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
