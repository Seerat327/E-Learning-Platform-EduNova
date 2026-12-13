import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import eduNovaLogo from "../assets/edunova-logo.jpeg";
import useEduNova from "../hooks/useEduNova";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function SiteNav({
  showSignup = true,
  loginLabel = "Log In",
}) {
  const { currentUser, loggedIn, logout } = useEduNova();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = loggedIn && currentUser;

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    logout();
    window.alert("You have been logged out successfully.");
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo" aria-label="EduNova home">
        <img src={eduNovaLogo} alt="" />
      </Link>

      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              isActive ||
              (item.to === "/courses" &&
                ["/explore", "/explore-courses"].includes(location.pathname))
                ? "active"
                : ""
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-buttons">
        <button
          type="button"
          className="login-btn"
          onClick={() => {
            if (isAuthenticated) {
              window.alert(`Welcome back, ${currentUser.firstName}!`);
            } else {
              navigate("/login", { state: { from: location.pathname } });
            }
          }}
        >
          {isAuthenticated
            ? `Welcome, ${currentUser.firstName}`
            : loginLabel}
        </button>
        {showSignup && (
          <button
            type="button"
            className="signup-btn"
            onClick={isAuthenticated ? handleLogout : () => navigate("/signup")}
          >
            {isAuthenticated ? "Logout" : "Sign Up"}
          </button>
        )}
      </div>
    </header>
  );
}
