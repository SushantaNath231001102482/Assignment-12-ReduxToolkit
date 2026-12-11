
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyDiscount,
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectCartTotal,
} from "../features/cart/cartSlice";

const money = (value) => `$${Number(value).toFixed(2)}`;

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectCartTotal);

  const [code, setCode] = useState("");

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your shopping cart is empty</h2>
          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/" className="cart-shop-btn">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      {/* Page Heading */}
      <div className="cart-page-heading">
        <div>
          <h1>Shopping Cart</h1>
          <p>{count} item(s) in your cart</p>
        </div>

        <Link to="/" className="back-shopping">
          ← Continue Shopping
        </Link>
      </div>

      <div className="cart-layout">

        {/* LEFT: Cart Products */}
        <section className="cart-list">

          <div className="cart-list-heading">
            <h2>Your Items</h2>
            <span>{items.length} products</span>
          </div>

          {items.map((item) => (
            <article className="cart-item" key={item.id}>

              {/* Product Image */}
              <Link
                to={`/product/${item.id}`}
                className="cart-product-image"
              >
                <img
                  src={item.image}
                  alt={item.title}
                />
              </Link>

              {/* Product Information */}
              <div className="cart-product-info">

                <Link
                  to={`/product/${item.id}`}
                  className="cart-product-title"
                >
                  {item.title}
                </Link>

                <p className="cart-product-category">
                  {item.category}
                </p>

                <p className="cart-unit-price">
                  {money(item.price)} each
                </p>

                <div className="cart-quantity">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>
                </div>

              </div>

              {/* Price and Remove */}
              <div className="cart-product-actions">

                <strong className="cart-item-total">
                  {money(item.price * item.quantity)}
                </strong>

                <button
                  type="button"
                  className="cart-remove-btn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  🗑 Remove
                </button>

              </div>
            </article>
          ))}

          <div className="cart-continue">
            <Link to="/">← Continue Shopping</Link>
          </div>

        </section>

        {/* RIGHT: Order Summary */}
        <aside className="cart-summary">

          <h2>Order Summary</h2>

          <div className="cart-coupon">
            <label htmlFor="coupon-code">
              Have a discount code?
            </label>

            <div className="coupon-input-group">
              <input
                id="coupon-code"
                type="text"
                placeholder="Enter SAVE10"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />

              <button
                type="button"
                onClick={() => dispatch(applyDiscount(code))}
              >
                Apply
              </button>
            </div>

            {code.trim() !== "" && (
              <small className={discount > 0 ? "coupon-success" : "coupon-error"}>
                {discount > 0
                  ? "✓ SAVE10 discount applied!"
                  : "Invalid code. Try SAVE10."}
              </small>
            )}
          </div>

          <div className="summary-divider" />

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </div>

          <div className="summary-row discount-row">
            <span>Discount</span>
            <strong>− {money(discount)}</strong>
          </div>

          <div className="summary-row">
            <span>Tax (5%)</span>
            <strong>{money(tax)}</strong>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </div>

          <button
            type="button"
            className="cart-checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout →
          </button>

          <div className="cart-secure-info">
            <span>🔒</span>
            <p>Secure checkout · Safe shopping</p>
          </div>

          <div className="cart-delivery-info">
            <span>📦</span>
            <p>Fast and reliable delivery</p>
          </div>

        </aside>

      </div>
    </main>
  );
}
