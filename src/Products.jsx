import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { categories, categoryPath, gallery, products } from "./catalog.js";
import { NotFound, PageIntro } from "./SiteContent.jsx";
import Photo from "./Photo.jsx";

function ProductCards({ entries }) {
  return (
    <div className="product-grid">
      {entries.map((product) => (
        <Link className="product-card" key={product.path} to={product.path}>
          <Photo image={product.image} />
          <div>
            <p className="eyebrow">{product.label}</p>
            <h2>{product.fullname || product.name}</h2>
            <span className="text-link">Product details <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function CatalogDirectory() {
  return (
    <div className="catalog-directory">
      {categories.map((category) => (
        <section key={category.name}>
          <h2><Link to={category.path}>{category.name}</Link></h2>
          <ul>{category.products.map((product) => <li key={product.path}><Link to={product.path}>{product.name}</Link></li>)}</ul>
        </section>
      ))}
    </div>
  );
}

function CatalogResults({ category }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visibleProducts = (category?.products || products).filter((product) => (
    [product.name, product.fullname, product.label].some((value) => value?.toLowerCase().includes(query))
  ));

  return (
    <section className="container page-section">
      <PageIntro label="Catalogue" title={category ? category.name : "All Our Products"}>
        Browse our range of copper, brass, cupro nickel and other metal products.
      </PageIntro>
      {!category && !query && (
        <>
          <div className="catalog-photo-rail" aria-label="Product photos">
            {gallery.slice(0, 6).map(({ image, name }) => <Photo image={image} alt={name} key={image.url} />)}
          </div>
          <Link className="text-link catalog-photo-link" to="/photos">View all photos →</Link>
        </>
      )}
      <div className="catalog-controls">
        <nav className="filters" aria-label="Filter by material">
          <Link to="/products" aria-current={category ? undefined : "page"}>All products</Link>
          {categories.map((item) => (
            <Link key={item.name} to={item.path} aria-current={category === item ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <label className="search-label">
          <span className="sr-only">Search products</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" />
        </label>
      </div>
      <p className="result-count" role="status">{visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}</p>
      {!category && !query && <CatalogDirectory />}
      {(category || query) && (visibleProducts.length ? <ProductCards entries={visibleProducts} /> : <p>No products match your search.</p>)}
    </section>
  );
}

export function Catalog() {
  const { type } = useParams();
  const category = categories.find((entry) => entry.name === type);

  if (type && !category) return <NotFound />;
  return <CatalogResults key={type || "all"} category={category} />;
}

function DetailList({ title, items }) {
  return (
    <section className="spec-panel">
      <h2>{title}</h2>
      <ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul>
    </section>
  );
}

export function Product() {
  const { type, product: productParam } = useParams();
  const product = products.find((item) => item.category === type && item.name === productParam.replaceAll("!", "/"));

  if (!product) return <NotFound />;

  const title = product.fullname || product.name;
  const enquiry = new URLSearchParams({ product: title });

  return (
    <article className="container page-section">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/products">Products</Link><span aria-hidden="true">/</span><Link to={categoryPath(type)}>{product.label}</Link>
      </nav>
      <div className="product-detail">
        <Photo image={product.image} alt={product.name} priority />
        <div>
          <PageIntro label={product.label} title={title} />
          <p className="product-description">{product.description.replaceAll("\n ", "\n\n")}</p>
          <Link className="button button-primary" to={`/contact?${enquiry}`}>Enquire about this product <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="spec-grid">
        {product.applications?.length > 0 && <DetailList title="Applications" items={product.applications} />}
        {product.advantages?.length > 0 && <DetailList title="Benefits" items={product.advantages} />}
        {Object.entries(product.additional || {}).map(([title, items]) => <DetailList key={title} title={title} items={items} />)}
        {Object.entries(product.additionalDesc || {}).map(([title, description]) => (
          <section className="spec-panel" key={title}><h2>{title}</h2><p>{description}</p></section>
        ))}
        {Object.entries(product.sheetinfo || {}).map(([title, rows]) => (
          <section className="spec-panel" key={title}>
            <h2>{title}</h2>
            <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>
        ))}
      </div>
    </article>
  );
}
