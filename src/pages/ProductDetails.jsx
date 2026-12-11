import { useEffect } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchProductById,
  clearSelectedProduct,
} from "../features/products/productsSlice";

import {
  addToCart,
} from "../features/cart/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    selectedProduct: product,
    selectedStatus,
    selectedError,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  if (
    selectedStatus === "idle" ||
    selectedStatus === "loading"
  ) {
    return (
      <main className="container state">
        Loading product...
      </main>
    );
  }

  if (selectedStatus === "failed") {
    return (
      <main className="container state error">
        {selectedError}
      </main>
    );
  }

  if (!product) {
    return (
      <main className="container state">
        Product not found.
      </main>
    );
  }

  return (
    <main className="container">
      <Link to="/">← Back to shop</Link>

      <section className="detail">
        <img
          src={product.image}
          alt={product.title}
        />

        <div>
          <small>{product.category}</small>

          <h1>{product.title}</h1>

          <p>
            ★ {product.rating?.rate}
            {" "}({product.rating?.count} reviews)
          </p>

          <p>{product.description}</p>

          <h2>${product.price.toFixed(2)}</h2>

          <button
            className="btn btn-primary"
            onClick={() =>
              dispatch(addToCart(product))
            }
          >
            Add to cart
          </button>
        </div>
      </section>
    </main>
  );
}