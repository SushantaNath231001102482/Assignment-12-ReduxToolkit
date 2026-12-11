import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  placeOrder,
} from "../features/orders/ordersSlice";

import {
  clearCart,
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectCartTotal,
} from "../features/cart/cartSlice";

const money = (value) => `$${value.toFixed(2)}`;

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(
    (state) => state.auth.user
  );

  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectCartTotal);

  const confirmOrder = () => {
    if (!items.length) return;

    dispatch(
      placeOrder({
        user,
        items,
        subtotal,
        discount,
        tax,
        total,
      })
    );

    dispatch(clearCart());

    navigate("/orders?confirmed=1");
  };

  if (!items.length) {
    return (
      <main className="container state">
        No items to checkout.
        <Link to="/">Shop now</Link>
      </main>
    );
  }

  return (
    <main className="container narrow">
      <section className="form">
        <small>FINAL STEP</small>

        <h1>Checkout</h1>

        <p>
          Signed in as {user?.name}
          {" "}({user?.email})
        </p>

        {items.map((item) => (
          <p key={item.id}>
            {item.title} × {item.quantity}
            {" "}
            <b>
              {money(item.price * item.quantity)}
            </b>
          </p>
        ))}

        <hr />

        <p>Subtotal: {money(subtotal)}</p>
        <p>Discount: {money(discount)}</p>
        <p>Tax: {money(tax)}</p>

        <h2>Total: {money(total)}</h2>

        <small>
          Simulated checkout. No payment is collected.
        </small>

        <button
          className="btn btn-primary full"
          onClick={confirmOrder}
        >
          Confirm order
        </button>

        <Link to="/cart">Back to cart</Link>
      </section>
    </main>
  );
}