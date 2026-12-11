
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

import {
  setSearch,
  setCategory,
  setMaxPrice,
  resetFilters,
} from "../features/products/productsViewSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const search = useSelector((state) => state.productsView.search);

  const { darkMode, toggleTheme } = useTheme();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const showCategory = (category) => {
    dispatch(setCategory(category));
    dispatch(setMaxPrice(1000));
    navigate("/");
  };

  const showDeals = () => {
    dispatch(setCategory("all"));
    dispatch(setMaxPrice(50));
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/");
  };

  const handleAll = () => {
    dispatch(resetFilters());
    navigate("/");
  };

  return (
    <>
      <header className="amazon-header">
        <Link to="/" className="amazon-logo">
          Shop<span>Now</span>
          <small>.in</small>
        </Link>

        <form className="amazon-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <button type="submit" aria-label="Search">
            🔍
          </button>
        </form>

        <div className="amazon-nav-actions">
          <Link to="/login" className="amazon-nav-item">
            <small>Hello, Sign in</small>
            <strong>Account</strong>
          </Link>

          <Link to="/orders" className="amazon-nav-item">
            <small>Returns</small>
            <strong>&amp; Orders</strong>
          </Link>

          <Link to="/cart" className="amazon-cart">
            🛒 <strong>Cart ({cartCount})</strong>
          </Link>

          <button
            type="button"
            className="amazon-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <nav className="amazon-subnav">
        <button type="button" onClick={handleAll}>
          ☰ All
        </button>

        <button type="button" onClick={showDeals}>
          Today's Deals
        </button>

        <button
          type="button"
          onClick={() => showCategory("electronics")}
        >
          Electronics
        </button>

        <button
          type="button"
          onClick={() => showCategory("men's clothing")}
        >
          Men's Fashion
        </button>

        <button
          type="button"
          onClick={() => showCategory("women's clothing")}
        >
          Women's Fashion
        </button>

        <button
          type="button"
          onClick={() => showCategory("jewelery")}
        >
          Jewelry
        </button>

        <Link to="/orders">My Orders</Link>
      </nav>
    </>
  );
}
