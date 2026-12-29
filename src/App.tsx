import { lazy, Suspense, useMemo, useState } from "react";
import { ArrowRight, Heart, Search, ShoppingBag, SlidersHorizontal, Sparkles } from "lucide-react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { products } from "./data/products";
import type { Category } from "./types";

const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const categories: Category[] = ["All", "Home", "Tech", "Lifestyle"];

function Storefront() {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const navigate = useNavigate();

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, search, sort]);

  const toggleWishlist = (id: number) => setWishlist((current) =>
    current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
  );

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="LuxeCart home"><span className="brand-mark">L</span> luxecart<span className="brand-dot">.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop</a><a href="#story">Our story</a><a href="#newsletter">Journal</a>
        </nav>
        <a className="bag-link" href="#shop" aria-label={`Shopping bag, ${wishlist.length} saved items`}><Heart size={18}/><span>Saved</span><b>{wishlist.length}</b></a>
      </header>

      <main>
        <section className="hero" id="story">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={14}/> CURATED FOR EVERYDAY LIVING</p>
            <h1>Good things.<br/><em>Better living.</em></h1>
            <p className="hero-description">Thoughtful objects, timeless essentials and little upgrades that make every day feel a little more special.</p>
            <a className="dark-button" href="#shop">Explore collection <ArrowRight size={16}/></a>
            <div className="hero-note"><span className="note-line"/> CONSIDERED DESIGN · MADE TO LAST</div>
          </div>
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="Warm, minimal living room with natural textures and carefully selected home objects" fetchPriority="high"/>
            <div className="floating-card"><span>THE SLOW LIVING EDIT</span><strong>Small details.<br/>Big feeling.</strong><span className="circle-arrow"><ArrowRight size={17}/></span></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Shopping benefits">
          <span>✳ Thoughtfully selected</span><span>◇ Quality over quantity</span><span>↗ Designed for everyday</span><span>♡ A little joy, delivered</span>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">THE COLLECTION</p><h2>Find your everyday favourite.</h2></div>
            <p className="result-count">{visibleProducts.length} carefully chosen pieces</p>
          </div>
          <div className="toolbar">
            <div className="category-tabs" role="group" aria-label="Filter products by category">
              {categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
            </div>
            <div className="tools-right">
              <label className="search-box"><Search size={17}/><span className="sr-only">Search products</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the collection..." /></label>
              <label className="sort-box"><SlidersHorizontal size={16}/><span className="sr-only">Sort products</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
            </div>
          </div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <Link to={`/product/${product.id}`} aria-label={`View ${product.name} details`}>
                  <img src={product.image} alt={product.name} loading="lazy" decoding="async"/>
                </Link>
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <button className={`wishlist ${wishlist.includes(product.id) ? "saved" : ""}`} onClick={() => toggleWishlist(product.id)} aria-label={`${wishlist.includes(product.id) ? "Remove" : "Add"} ${product.name} ${wishlist.includes(product.id) ? "from" : "to"} wishlist`} aria-pressed={wishlist.includes(product.id)}><Heart size={17} fill={wishlist.includes(product.id) ? "currentColor" : "none"}/></button>
              </div>
              <div className="product-meta"><span>{product.category}</span><span>★ {product.rating.toFixed(1)}</span></div>
              <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
              <div className="price-row"><strong>₹{product.price.toLocaleString("en-IN")}</strong>{product.oldPrice && <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>}</div>
            </article>)}
          </div> : <div className="empty-state"><ShoppingBag size={28}/><h3>No pieces found</h3><p>Try another search or category.</p><button className="text-button" onClick={() => {setSearch("");setCategory("All");}}>Clear filters</button></div>}
        </section>

        <section className="newsletter" id="newsletter"><div><p className="eyebrow">A NOTE FROM US</p><h2>Good finds, occasionally.</h2><p>Get a little inspiration and first look at new arrivals.</p></div><form onSubmit={(e) => {e.preventDefault(); alert("Thanks for joining the LuxeCart list!");}}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" required placeholder="Your email address"/><button type="submit">Sign me up <ArrowRight size={15}/></button></form></section>
      </main>
      <footer><Link to="/" className="brand"><span className="brand-mark">L</span> luxecart<span className="brand-dot">.</span></Link><span>Objects for better living.</span><span>© 2026 LuxeCart Studio</span></footer>
    </>
  );
}

export default function App() {
  return <Suspense fallback={<div className="loading-screen" role="status">Loading product details…</div>}><Routes><Route path="/" element={<Storefront/>}/><Route path="/product/:id" element={<ProductDetails/>}/></Routes></Suspense>;
}