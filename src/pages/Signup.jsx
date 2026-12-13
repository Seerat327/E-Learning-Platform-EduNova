import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import signupStyles from "../assets/signup.css?url";
import RouteStyles from "../components/RouteStyles";
import useEduNova from "../hooks/useEduNova";

function Signup() {
  const navigate = useNavigate();
  const { createAccount } = useEduNova();
  const [visiblePasswords, setVisiblePasswords] = useState({
    password: false,
    confirmPassword: false,
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const togglePassword = (field) => {
    setVisiblePasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const firstName = String(values.get("firstName") || "").trim();
    const lastName = String(values.get("lastName") || "").trim();
    const email = String(values.get("email") || "").trim().toLowerCase();
    const password = String(values.get("password") || "");
    const confirmPassword = String(values.get("confirmPassword") || "");
    const termsAccepted = values.get("terms") === "on";

    if (!firstName || !lastName) {
      setMessageType("error");
      setMessage("Please enter your first and last name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessageType("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setMessageType("error");
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match.");
      return;
    }

    if (!termsAccepted) {
      setMessageType("error");
      setMessage("Please accept the Terms of Service.");
      return;
    }

    const user = { firstName, lastName, email, password };
    try {
      createAccount(user);
    } catch (error) {
      setMessageType("error");
      setMessage("Unable to create your account. Please try again.");
      console.error("Unable to save the EduNova account.", error);
      return;
    }

    setMessageType("success");
    setMessage(`Welcome to EduNova, ${firstName}! Account created successfully.`);
    window.setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <>
      <RouteStyles href={signupStyles} />
      <div className="signup-page">
        <div className="signup-left">
          <div className="left-content">
          <Link to="/" className="logo">
            <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            Edu<span>Nova</span>
          </Link>
          <div className="hero-text">
            <span>START YOUR JOURNEY</span>
            <h1>
              Learn Today.
              <strong>Grow Tomorrow.</strong>
            </h1>
            <p>
              Join thousands of learners building valuable skills and creating
              better opportunities with EduNova.
            </p>
          </div>
            <div className="stats">
              <div className="stat">
                <h3>50K+</h3>
                <p>Active Learners</p>
              </div>
              <div className="stat">
                <h3>120+</h3>
                <p>Courses</p>
              </div>
              <div className="stat">
                <h3>4.9★</h3>
                <p>Average Rating</p>
              </div>
            </div>
            <div className="quote">
              <i className="fa-solid fa-quote-left" aria-hidden="true"></i>
              <p>
                &quot;Education is the most powerful tool you can use to change
                your future.&quot;
              </p>
            </div>
          </div>
        </div>

        <div className="signup-right">
          <div className="signup-container">
          <div className="mobile-logo">
            <Link to="/" className="logo">
              <i
                className="fa-solid fa-graduation-cap"
                aria-hidden="true"
              ></i>
              Edu<span>Nova</span>
            </Link>
          </div>

          <div className="signup-heading">
            <h2>Create Your Account</h2>
            <p>Start your learning journey with EduNova today.</p>
          </div>

          <form id="signupForm" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="signup-first-name">First Name</label>
                <div className="input-box">
                  <i className="fa-regular fa-user" aria-hidden="true"></i>
                  <input
                    type="text"
                    id="signup-first-name"
                    name="firstName"
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="signup-last-name">Last Name</label>
                <div className="input-box">
                  <i className="fa-regular fa-user" aria-hidden="true"></i>
                  <input
                    type="text"
                    id="signup-last-name"
                    name="lastName"
                    placeholder="Last name"
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <div className="input-box">
                <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="signup-password">Password</label>
                <div className="input-box">
                  <i className="fa-solid fa-lock" aria-hidden="true"></i>
                  <input
                    type={visiblePasswords.password ? "text" : "password"}
                    id="signup-password"
                    name="password"
                    placeholder="Create password"
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="show-password"
                    aria-label={
                      visiblePasswords.password ? "Hide password" : "Show password"
                    }
                    onClick={() => togglePassword("password")}
                  >
                    <i
                      className={`fa-regular ${
                        visiblePasswords.password ? "fa-eye-slash" : "fa-eye"
                      }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="signup-confirm-password">
                  Confirm Password
                </label>
                <div className="input-box">
                  <i className="fa-solid fa-lock" aria-hidden="true"></i>
                  <input
                    type={
                      visiblePasswords.confirmPassword ? "text" : "password"
                    }
                    id="signup-confirm-password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="show-password"
                    aria-label={
                      visiblePasswords.confirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() => togglePassword("confirmPassword")}
                  >
                    <i
                      className={`fa-regular ${
                        visiblePasswords.confirmPassword
                          ? "fa-eye-slash"
                          : "fa-eye"
                      }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="terms-check">
              <label>
                <input type="checkbox" name="terms" required />
                <span>
                  I agree to the <a href="#terms">Terms of Service</a> and{" "}
                  <a href="#privacy">Privacy Policy</a>
                </span>
              </label>
            </div>

            <button type="submit" className="signup-button">
              Create Account
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
            <div
              className="message"
              id="message"
              role="status"
              aria-live="polite"
              data-status={messageType}
              style={{ color: messageType === "success" ? "#16a34a" : "#dc2626" }}
            >
              {message}
            </div>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>
          <button
            type="button"
            className="google-btn"
            onClick={() =>
              window.alert(
                "Google Sign Up is not connected yet.\n\nPlease create an EduNova account."
              )
            }
          >
            <i className="fa-brands fa-google" aria-hidden="true"></i>
            Sign up with Google
          </button>
          <p className="login-text">
            Already have an account? <Link to="/login">Log In</Link>
          </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
