import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import loginStyles from "../assets/login.css?url";
import RouteStyles from "../components/RouteStyles";
import useEduNova from "../hooks/useEduNova";

const allowedReturnPaths = new Set([
  "/",
  "/courses",
  "/explore",
  "/explore-courses",
]);

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, enroll, enrollments } = useEduNova();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(
    () => localStorage.getItem("edunovaRemember") === "true"
  );
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const email = String(values.get("email") || "").trim().toLowerCase();
    const password = String(values.get("password") || "");
    const savedUser = localStorage.getItem("edunovaUser");

    if (!email || !password) {
      setMessageType("error");
      setMessage("Please enter your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessageType("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!savedUser) {
      setMessageType("error");
      setMessage("No account found. Please sign up first.");
      return;
    }

    let user;
    try {
      user = JSON.parse(savedUser);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      console.error("EduNova account data contains invalid JSON.", error);
      setMessageType("error");
      setMessage("Unable to read your account. Please sign up again.");
      return;
    }

    if (!user || typeof user.email !== "string" || typeof user.password !== "string") {
      console.error("EduNova account data is incomplete.");
      setMessageType("error");
      setMessage("Unable to read your account. Please sign up again.");
      return;
    }

    if (email !== user.email.toLowerCase()) {
      setMessageType("error");
      setMessage("Incorrect email address.");
      return;
    }

    if (password !== user.password) {
      setMessageType("error");
      setMessage("Incorrect password.");
      return;
    }

    login(user, remember);
    const selectedCourse = localStorage.getItem("edunovaSelectedCourse");
    if (selectedCourse && !enrollments.includes(selectedCourse)) {
      enroll(selectedCourse);
    }

    setMessageType("success");
    setMessage(`Login successful! Welcome back, ${user.firstName}!`);

    const storedRedirect = localStorage.getItem("edunovaRedirectAfterLogin");
    const returnPath =
      storedRedirect && allowedReturnPaths.has(storedRedirect)
        ? storedRedirect
        : location.state?.from && allowedReturnPaths.has(location.state.from)
          ? location.state.from
          : "/";

    localStorage.removeItem("edunovaRedirectAfterLogin");
    localStorage.removeItem("edunovaSelectedCourse");
    window.setTimeout(() => navigate(returnPath, { replace: true }), 1200);
  };

  return (
    <>
      <RouteStyles href={loginStyles} />
      <div className="login-page">
        <div className="login-left">
          <div className="left-content">
          <Link to="/" className="logo">
            <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            Edu<span>Nova</span>
          </Link>
          <div className="hero-text">
            <span>WELCOME BACK</span>
            <h1>
              Continue Your
              <strong>Learning Journey.</strong>
            </h1>
            <p>
              Log in to access your courses, track your progress and continue
              learning anytime, anywhere.
            </p>
          </div>
            <div className="features">
              {[
                [
                  "fa-book-open",
                  "Learn at Your Pace",
                  "Access your courses whenever you want.",
                ],
                [
                  "fa-chart-line",
                  "Track Your Progress",
                  "Keep track of your learning journey.",
                ],
                [
                  "fa-certificate",
                  "Earn Certificates",
                  "Complete courses and earn certificates.",
                ],
              ].map(([icon, title, description]) => (
                <div className="feature" key={title}>
                  <div className="feature-icon">
                    <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-container">
          <div className="mobile-logo">
            <Link to="/" className="logo">
              <i
                className="fa-solid fa-graduation-cap"
                aria-hidden="true"
              ></i>
              Edu<span>Nova</span>
            </Link>
          </div>

          <div className="login-heading">
            <h2>Welcome Back!</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className="input-box">
                <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                <input
                  type="email"
                  id="login-email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="password-label">
                <label htmlFor="login-password">Password</label>
                <a
                  href="#forgot-password"
                  onClick={(event) => {
                    event.preventDefault();
                    if (!localStorage.getItem("edunovaUser")) {
                      window.alert(
                        "No EduNova account found.\n\nPlease create an account first."
                      );
                    } else {
                      window.alert(
                        "For this demo website, password reset is not connected.\n\nYou can create a new account using Sign Up."
                      );
                    }
                  }}
                >
                  Forgot Password?
                </a>
              </div>
              <div className="input-box">
                <i className="fa-solid fa-lock" aria-hidden="true"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  id="login-password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <i
                    className={`fa-regular ${
                      showPassword ? "fa-eye-slash" : "fa-eye"
                    }`}
                    aria-hidden="true"
                  ></i>
                </button>
              </div>
            </div>

            <div className="remember">
              <label>
                <input
                  type="checkbox"
                  name="remember"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                Remember me
              </label>
            </div>

            <button type="submit" className="login-button">
              Log In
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
                "Google Login is not connected yet.\n\nPlease use your EduNova account."
              )
            }
          >
            <i className="fa-brands fa-google" aria-hidden="true"></i>
            Continue with Google
          </button>
          <p className="signup-text">
            Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
          </p>
          <p className="terms">
            By continuing, you agree to our <a href="#terms">Terms of Service</a>{" "}
            and <a href="#privacy">Privacy Policy</a>.
          </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
