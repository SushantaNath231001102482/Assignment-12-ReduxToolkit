
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const rating = product.rating?.rate ?? 0;
  const reviewCount = product.rating?.count ?? 0;

  const price = Number(product.price || 0);

  return (
    <article className="product-card">

      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </Link>

      {/* Product Information */}
      <div className="product-info">

        <small className="product-category">
          {product.category}
        </small>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        {/* Rating */}
        <div className="rating">
          <span className="rating-stars">
            {"★".repeat(Math.max(0, Math.min(5, Math.round(rating))))}
            {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(rating))))}
          </span>

          <span className="rating-value">
            {rating.toFixed(1)}
          </span>

          <span className="review-count">
            ({reviewCount} reviews)
          </span>
        </div>

        {/* Price and Cart */}
        <div className="product-bottom">

          <div className="product-price">
            <span className="price-symbol">$</span>
            <strong>{price.toFixed(2)}</strong>
          </div>

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>

        </div>
      </div>
    </article>
  );
}
