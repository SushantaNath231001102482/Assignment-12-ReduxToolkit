
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../features/products/productsSlice";

import {
  setSearch,
  setCategory,
  setSort,
  setMaxPrice,
  resetFilters,
} from "../features/products/productsViewSlice";

import {
  selectCategories,
  selectFilteredProducts,
} from "../features/products/productSelectors";

const categoryNames = {
  all: "All Products",
  electronics: "Electronics",
  "men's clothing": "Men's Fashion",
  "women's clothing": "Women's Fashion",
  jewelery: "Jewelry",
};

export default function Home() {
  const dispatch = useDispatch();

  const { status, error } = useSelector((state) => state.products);

  const { search, category, sort, maxPrice } = useSelector(
    (state) => state.productsView
  );

  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const handleRefresh = () => {
    dispatch(fetchProducts());
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  const heading =
    categoryNames[category] ||
    (maxPrice < 1000 ? "Today's Deals" : "Explore Products");

  return (
    <main className="home-container">
      <section className="hero-section">
        <div>
          <h1>Welcome to ShopNow</h1>
          <p>Discover amazing products at great prices.</p>

          <a href="#products" className="hero-btn">
            Shop Now
          </a>
        </div>
      </section>

      <div className="home-heading">
        <div>
          <h2>{heading}</h2>
          <p>Find the best products for you.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={handleRefresh}
          disabled={status === "loading"}
        >
          {status === "loading" ? "Loading..." : "↻ Refresh"}
        </button>
      </div>

      <section className="filter-section">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="filter-input"
        />

        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          className="filter-select"
        >
          <option value="all">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {categoryNames[item] || item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => dispatch(setSort(e.target.value))}
          className="filter-select"
        >
          <option value="default">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name: A to Z</option>
        </select>

        <select
          value={maxPrice}
          onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
          className="filter-select"
        >
          <option value={1000}>All Prices</option>
          <option value={25}>Under $25</option>
          <option value={50}>Under $50</option>
          <option value={100}>Under $100</option>
          <option value={500}>Under $500</option>
        </select>

        <button className="reset-btn" onClick={handleReset}>
          Reset Filters
        </button>
      </section>

      <section id="products" className="products-section">
        <div className="products-heading">
          <h2>{heading}</h2>
          <span>{products.length} products found</span>
        </div>

        {status === "loading" && (
          <div className="status-message">
            <h3>Loading products...</h3>
            <p>Please wait while we fetch the products.</p>
          </div>
        )}

        {status === "failed" && (
          <div className="status-message error-message">
            <h3>Something went wrong!</h3>
            <p>{error || "Unable to load products."}</p>
            <button onClick={handleRefresh}>Try Again</button>
          </div>
        )}

        {status === "succeeded" && products.length === 0 && (
          <div className="status-message">
            <h3>No products found</h3>
            <p>Try changing your search or filters.</p>
            <button onClick={handleReset}>
              Clear Filters
            </button>
          </div>
        )}

        {status === "succeeded" && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
