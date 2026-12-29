import { ArrowLeft, Heart, ShoppingBag, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  if (!product) return <main className="not-found"><h1>We couldn't find that piece.</h1><Link to="/" className="dark-button"><ArrowLeft size={16}/> Back to collection</Link></main>;
  return <main className="detail-page">
    <Link to="/" className="back-link"><ArrowLeft size={17}/> Back to collection</Link>
    <div className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={product.name} fetchPriority="high"/></div>
      <div className="detail-copy"><p className="eyebrow">{product.category.toUpperCase()} / THE COLLECTION</p><h1>{product.name}</h1><div className="rating"><Star size={16} fill="currentColor"/> {product.rating} <span>Customer favourite</span></div><div className="detail-price">₹{product.price.toLocaleString("en-IN")} {product.oldPrice && <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>}</div><p className="detail-description">{product.description}</p><button className="dark-button" onClick={() => alert(`${product.name} added to your bag!`)}><ShoppingBag size={17}/> Add to bag</button><p className="shipping-note">Complimentary delivery on orders over ₹2,500.</p><div className="detail-perks"><span>✓ Carefully selected</span><span>✓ Easy returns</span><span>✓ Secure checkout</span></div><Link to="/" className="continue-link"><Heart size={15}/> Discover more pieces</Link></div>
    </div>
  </main>;
}