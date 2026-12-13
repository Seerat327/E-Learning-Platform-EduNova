import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import aboutStyles from "../assets/about.css?url";
import RouteStyles from "../components/RouteStyles";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";

const statTargets = [
  { value: 50, suffix: "K+" },
  { value: 120, suffix: "+" },
  { value: 80, suffix: "+" },
  { value: 35, suffix: "K+" },
];

function About() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(statTargets.map(() => 0));

  useEffect(() => {
    const revealElements = document.querySelectorAll(
      ".mission-card, .feature-card, .value, .stat-card, .about-image, .about-text"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timers = statTargets.map(({ value }, index) => {
      let current = 0;
      const increment = Math.ceil(value / 50);
      const timer = window.setInterval(() => {
        current = Math.min(value, current + increment);
        setStats((previous) =>
          previous.map((stat, statIndex) =>
            statIndex === index ? current : stat
          )
        );
        if (current === value) window.clearInterval(timer);
      }, 30);
      return timer;
    });

    return () => timers.forEach(window.clearInterval);
  }, []);

  return (
    <>
      <RouteStyles href={aboutStyles} />
      <SiteNav />

      <section className="about-hero">
        <div className="hero-content">
          <span className="hero-label">ABOUT EDUNOVA</span>
          <h1>
            Empowering People Through
            <span> Better Learning</span>
          </h1>
          <p>
            EduNova is a modern online learning platform built to make quality
            education accessible, engaging and practical for everyone.
          </p>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-image">
          <div className="image-card main-card">
            <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            <h3>Learn Without Limits</h3>
            <p>Education that fits your life, your goals and your future.</p>
          </div>
          <div className="floating-card">
            <strong>50K+</strong>
            <span>Learners</span>
          </div>
        </div>

        <div className="about-text">
          <span className="section-label">WHO WE ARE</span>
          <h2>
            Learning should be
            <span> simple and accessible.</span>
          </h2>
          <p>
            EduNova is an e-learning platform created with one simple idea:
            everyone should have access to high-quality education.
          </p>
          <p>
            We bring together carefully designed courses, practical projects
            and expert knowledge to help students and professionals develop
            skills that are valuable in the real world.
          </p>
          <p>
            Whether you&apos;re starting your first programming course,
            learning artificial intelligence or improving your professional
            skills, EduNova helps you learn at your own pace.
          </p>
          <button
            className="primary-btn"
            type="button"
            onClick={() => navigate("/courses")}
          >
            Explore Our Courses
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </section>

      <section className="stats">
        {[
          ["fa-users", "Active Learners"],
          ["fa-book-open", "Online Courses"],
          ["fa-chalkboard-user", "Expert Instructors"],
          ["fa-certificate", "Certificates Earned"],
        ].map(([icon, label], index) => (
          <div className="stat-card" key={label}>
            <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
            <h2>
              {stats[index]}
              {statTargets[index].suffix}
            </h2>
            <p>{label}</p>
          </div>
        ))}
      </section>

      <section className="mission-section">
        <div className="section-heading">
          <span>WHAT DRIVES US</span>
          <h2>Our Mission &amp; Vision</h2>
          <p>
            We&apos;re building a learning platform focused on real skills,
            meaningful education and lifelong growth.
          </p>
        </div>
        <div className="mission-grid">
          <div className="mission-card">
            <div className="mission-icon blue">
              <i className="fa-solid fa-bullseye" aria-hidden="true"></i>
            </div>
            <h3>Our Mission</h3>
            <p>
              To make quality education accessible to everyone by providing
              affordable, practical and engaging online learning experiences.
            </p>
          </div>
          <div className="mission-card">
            <div className="mission-icon purple">
              <i className="fa-solid fa-eye" aria-hidden="true"></i>
            </div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted global learning community where anyone can
              acquire new skills and confidently build their future.
            </p>
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="section-heading">
          <span>WHY EDUNOVA</span>
          <h2>Learning Designed Around You</h2>
          <p>Everything you need to learn effectively and reach your goals.</p>
        </div>
        <div className="features">
          {[
            [
              "fa-laptop",
              "Learn Anywhere",
              "Access your courses from your laptop, tablet or mobile device whenever you want.",
            ],
            [
              "fa-clock",
              "Learn at Your Pace",
              "Study whenever it works for you and progress through lessons at your own speed.",
            ],
            [
              "fa-diagram-project",
              "Practical Projects",
              "Apply what you learn through projects and practical assignments designed for real-world skills.",
            ],
            [
              "fa-certificate",
              "Earn Certificates",
              "Complete courses and showcase your achievements with professional certificates.",
            ],
          ].map(([icon, title, description]) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon">
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="values-text">
          <span className="section-label">OUR VALUES</span>
          <h2>What We Believe In</h2>
          <p>Our values guide everything we build at EduNova.</p>
        </div>
        <div className="values-list">
          {[
            [
              "01",
              "Accessibility",
              "Learning should be available to everyone, regardless of background or location.",
            ],
            [
              "02",
              "Quality",
              "We focus on useful, accurate and high-quality educational content.",
            ],
            [
              "03",
              "Innovation",
              "We continuously improve the learning experience through technology and creativity.",
            ],
            [
              "04",
              "Growth",
              "We encourage learners to keep learning, experimenting and improving.",
            ],
          ].map(([number, title, description]) => (
            <div className="value" key={number}>
              <div className="value-number">{number}</div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <div className="cta-icon">
            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
          </div>
          <h2>Start Your Learning Journey</h2>
          <p>
            Discover courses, build new skills and take the next step toward
            your goals.
          </p>
          <Link to="/courses">
            Explore Courses
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

export default About;
