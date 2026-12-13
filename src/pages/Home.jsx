
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import homeStyles from "../home.css?url";
import RouteStyles from "../components/RouteStyles";
import useEduNova from "../hooks/useEduNova";
import heroImage from "../edunova-home.jpg";

function Home() {
  const navigate = useNavigate();
  const { currentUser, loggedIn, enrollments, logout, enroll } = useEduNova();

  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [stats, setStats] = useState([0, 0, 0, 0]);

  const testimonials = [
    {
      text: "EduNova completely changed my learning experience. The instructors are amazing!",
      name: "Sarah Johnson",
    },
    {
      text: "I landed my first internship after completing the Full Stack course.",
      name: "Rahul Sharma",
    },
    {
      text: "Excellent platform with engaging lessons and practical assignments.",
      name: "Emily Brown",
    },
  ];

  const faqs = [
    {
      question: "What is EduNova?",
      answer:
        "EduNova is an online learning platform offering industry-oriented courses.",
    },
    {
      question: "Do I receive a certificate?",
      answer:
        "Yes, every completed course includes a verified certificate.",
    },
    {
      question: "Are courses beginner friendly?",
      answer:
        "Absolutely! Courses are designed for beginners as well as professionals.",
    },
  ];

  const courses = [
    {
      icon: "fa-code",
      title: "Web Development",
      description:
        "Learn HTML, CSS, JavaScript and React from scratch.",
    },
    {
      icon: "fa-brain",
      title: "Artificial Intelligence",
      description:
        "Master Machine Learning and AI with practical projects.",
    },
    {
      icon: "fa-chart-line",
      title: "Digital Marketing",
      description:
        "SEO, Social Media Marketing and Google Ads.",
    },
  ];

  const features = [
    {
      icon: "fa-user-graduate",
      title: "Expert Mentors",
      description:
        "Learn directly from experienced industry professionals.",
    },
    {
      icon: "fa-laptop-code",
      title: "Hands-on Projects",
      description:
        "Build real-world projects to strengthen your portfolio.",
    },
    {
      icon: "fa-certificate",
      title: "Certificates",
      description:
        "Receive certificates after successful course completion.",
    },
  ];

  // PRELOADER
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // DARK / LIGHT MODE
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");

    return () => {
      document.body.classList.remove("dark-mode");
    };
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // SCROLL TO TOP BUTTON
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // TESTIMONIAL SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  // ANIMATED STATISTICS
  useEffect(() => {
    if (loading) return;

    const targets = [15, 250, 120, 98];
    const timers = [];

    targets.forEach((target, index) => {
      let current = 0;
      const increment = Math.ceil(target / 50);

      const timer = setInterval(() => {
        current += increment;

        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        setStats((prev) => {
          const updated = [...prev];
          updated[index] = current;
          return updated;
        });
      }, 30);

      timers.push(timer);
    });

    return () => timers.forEach(clearInterval);
  }, [loading]);

  // LOGIN / LOGOUT
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    logout();

    alert("You have been logged out successfully.");
    navigate("/");
  };

  const handleLoginClick = () => {
    if (loggedIn && currentUser) {
      alert("Welcome back, " + currentUser.firstName + "!");
    } else {
      navigate("/login");
    }
  };

  // COURSE ENROLLMENT
  const handleEnrollment = (courseName) => {
    if (!loggedIn) {
      const goToLogin = window.confirm(
        "Please login first to enroll in a course.\n\nDo you want to login?"
      );

      if (goToLogin) {
        localStorage.setItem("edunovaRedirectAfterLogin", "/");
        localStorage.setItem("edunovaSelectedCourse", courseName);
        navigate("/login");
      }

      return;
    }

    if (enrollments.includes(courseName)) {
      alert("You are already enrolled in " + courseName + "!");
      return;
    }

    enroll(courseName);

    alert(
      "Enrollment Successful!\n\nYou selected: " + courseName
    );
  };

  // NEWSLETTER VALIDATION
  const handleNewsletter = (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert(
      "Successfully subscribed!\n\nThank you for joining EduNova."
    );

    e.target.reset();
  };

  if (loading) {
    return (
      <>
        <RouteStyles href={homeStyles} />
        <div id="preloader">
          <div className="loader"></div>
          <h2>EduNova</h2>
          <p>Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <RouteStyles href={homeStyles} />
      <div id="website">

      {/* NAVBAR */}
      <header>
        <div className="logo">
          <h2>EduNova</h2>
        </div>

        <nav>
          <ul>
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/courses">Courses</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          id="themeToggle"
          onClick={toggleTheme}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={darkMode}
          style={{ cursor: "pointer", border: 0, font: "inherit" }}
        >
          <i
            className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"}`}
            id="themeIcon"
          ></i>
        </button>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={handleLoginClick}
          >
            {loggedIn && currentUser
              ? `Welcome, ${currentUser.firstName}`
              : "Login"}
          </button>

          <button
            className="signup-btn"
            onClick={() => {
              if (loggedIn && currentUser) {
                handleLogout();
              } else {
                navigate("/signup");
              }
            }}
          >
            {loggedIn && currentUser ? "Logout" : "Sign Up"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <p className="small-text">Welcome to EduNova</p>
          <p className="tagline">Learn Anytime, Anywhere</p>
          <p className="tagline">Grow Your Future With EduNova</p>

          <h1>
            Build Skills.<br />
            Shape Your Future.
          </h1>

          <p className="description">
            Learn from expert instructors through interactive
            courses designed to help you succeed in programming,
            AI, business, design, and more.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="explore-btn">
              Explore Courses
            </Link>

            <a
              href="https://youtu.be/R1dj2Fypoks?si=DwetUP493z5QMbT5"
              target="_blank"
              rel="noreferrer"
              className="demo-btn"
            >
              <i className="fa-solid fa-circle-play"></i>
              Watch Demo
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Online Learning" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {[
          [stats[0], "15K+", "Students"],
          [stats[1], "250+", "Courses"],
          [stats[2], "120+", "Expert Mentors"],
          [stats[3], "98%", "Satisfaction"],
        ].map(([number, original, label]) => {
          const suffix = original.replace(/[0-9]/g, "");

          return (
            <div className="stat-box" key={label}>
              <h2>
                {number === 0
                  ? "0" + suffix
                  : number.toLocaleString("en-IN") + suffix}
              </h2>
              <p>{label}</p>
            </div>
          );
        })}
      </section>

      {/* FEATURED COURSES */}
      <section className="courses">
        <div className="section-title">
          <h2>Featured Courses</h2>
          <p>Choose from our most popular programs.</p>
        </div>

        <div className="course-container">
          {courses.map((course) => (
            <div className="course-card" key={course.title}>
              <i className={`fa-solid ${course.icon}`}></i>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <button
                className="course-btn"
                onClick={() => handleEnrollment(course.title)}
                disabled={enrollments.includes(course.title)}
              >
                {enrollments.includes(course.title)
                  ? "Enrolled ✓"
                  : "Enroll Now"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <div className="section-title">
          <h2>Why Choose EduNova?</h2>
        </div>

        <div className="why-container">
          {features.map((feature) => (
            <div className="why-box" key={feature.title}>
              <i className={`fa-solid ${feature.icon}`}></i>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <div className="section-title">
          <h2>Student Testimonials</h2>
        </div>

        <div className="testimonial-slider">
          {testimonials.map((testimonial, index) => (
            <div
              className={`testimonial ${
                index === activeTestimonial ? "active" : ""
              }`}
              key={testimonial.name}
              style={{
                display: index === activeTestimonial ? "block" : "none",
              }}
            >
              <p>"{testimonial.text}"</p>
              <h4>- {testimonial.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
        </div>

        {faqs.map((faq, index) => (
          <div className="faq-item" key={faq.question}>
            <button
              className="faq-question"
              onClick={() =>
                setActiveFaq(activeFaq === index ? null : index)
              }
            >
              {faq.question}

              <i
                className={`fa-solid ${
                  activeFaq === index ? "fa-minus" : "fa-plus"
                }`}
              ></i>
            </button>

            {activeFaq === index && (
              <div className="faq-answer open">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Stay Updated</h2>

        <p>
          Subscribe to receive the latest courses and offers.
        </p>

        <form id="newsletter-form" onSubmit={handleNewsletter}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div>
            <h2>EduNova</h2>
            <p>Learn Anytime, Anywhere.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <p>Email : info@edunova.com</p>
            <p>Phone : +91 98765 43210</p>
          </div>
        </div>

        <hr />

        <p className="copyright">
          © 2026 EduNova. All Rights Reserved.
        </p>
      </footer>

      {/* SCROLL TO TOP */}
      {showScrollTop && (
        <button id="scrollTop" onClick={scrollToTop}>
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      )}

      </div>
    </>
  );
}

export default Home;
