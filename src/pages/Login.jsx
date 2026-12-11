
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  useLocation,
  useNavigate,
  Link,
} from "react-router-dom";

import { login } from "../features/auth/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.includes("@")) {
      setError("Enter your name and a valid email.");
      return;
    }

    dispatch(
      login({
        name: name.trim(),
        email: email.trim(),
      })
    );

    navigate(
      location.state?.from || "/checkout",
      { replace: true }
    );
  };

  return (
    <main className="login-page">
      <div className="login-wrapper">

        <Link to="/" className="login-logo">
          Shop<span>Ease</span>
          <small>.in</small>
        </Link>

        <form
          className="login-card"
          onSubmit={handleSubmit}
        >
          <div className="login-demo">
            DEMO ACCOUNT
          </div>

          <h1>Sign in</h1>

          <p className="login-description">
            Welcome back! Enter your details to continue shopping.
          </p>

          <div className="login-fields">
            <label htmlFor="login-name">
              Your name
            </label>

            <input
              id="login-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              placeholder="Alex Morgan"
              autoComplete="name"
              required
            />

            <label htmlFor="login-email">
              Email address
            </label>

            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="alex@example.com"
              autoComplete="email"
              required
            />
          </div>

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-submit"
          >
            Continue
          </button>

          <p className="login-terms">
            By continuing, you agree to ShopEase's
            demo shopping experience.
          </p>

          <div className="login-divider">
            <span>New to ShopEase?</span>
          </div>

          <Link to="/" className="login-back">
            Back to shop
          </Link>
        </form>

        <footer className="login-footer">
          © 2026 ShopEase · React + Redux Toolkit
        </footer>

      </div>
    </main>
  );
}
