import { useState } from "react";
import { Link } from "react-router-dom";
import "./LoginForm.css";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>Welcome Back 👋</h2>

        <p>
          Sign in to continue your learning journey.
        </p>

        <form>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />

            <button
              type="button"
              className="show-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          <div className="login-options">

            <label>

              <input type="checkbox" />

              Remember Me

            </label>

            <a href="#">Forgot Password?</a>

          </div>

          <button className="login-btn">
            Login
          </button>

        </form>

        <p className="register-link">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default LoginForm;