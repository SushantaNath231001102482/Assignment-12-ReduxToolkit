import { useSelector } from "react-redux";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

export default function Orders() {
  const orders = useSelector(
    (state) => state.orders.items
  );

  const [params] = useSearchParams();

  const confirmed =
    params.get("confirmed") === "1";

  return (
    <main className="container">
      {confirmed && (
        <div className="success">
          ✓ Order placed successfully!
        </div>
      )}

      <h1>Order history</h1>

      {!orders.length ? (
        <div className="state">
          No orders yet.
          <Link to="/">Start shopping</Link>
        </div>
      ) : (
        orders.map((order) => (
          <article
            className="order"
            key={order.id}
          >
            <b>{order.id}</b>

            <span>{order.status}</span>

            <p>
              {new Date(order.date).toLocaleString()}
            </p>

            <p>
              Placed by {order.user.name}
            </p>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.title} × {item.quantity}
              </p>
            ))}

            <h3>
              Total: ${order.total.toFixed(2)}
            </h3>
          </article>
        ))
      )}
    </main>
  );
}