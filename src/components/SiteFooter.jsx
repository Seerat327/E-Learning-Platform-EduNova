import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo">
            <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            Edu<span>Nova</span>
          </div>
          <p>Learn anytime, anywhere and build skills for your future.</p>
          <div className="socials" aria-label="Social media">
            <i className="fa-brands fa-instagram" aria-hidden="true"></i>
            <i className="fa-brands fa-facebook" aria-hidden="true"></i>
            <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
            <i className="fa-brands fa-youtube" aria-hidden="true"></i>
          </div>
        </div>

        <div className="footer-column">
          <h4>Platform</h4>
          <Link to="/courses">Courses</Link>
          <a href="#coming-soon" onClick={showComingSoon}>Instructors</a>
          <a href="#coming-soon" onClick={showComingSoon}>Pricing</a>
          <a href="#coming-soon" onClick={showComingSoon}>Certificates</a>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <a href="#coming-soon" onClick={showComingSoon}>Careers</a>
          <a href="#coming-soon" onClick={showComingSoon}>Blog</a>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <Link to="/contact">Help Center</Link>
          <Link to="/contact#faq">FAQs</Link>
          <a href="#coming-soon" onClick={showComingSoon}>Privacy Policy</a>
          <a href="#coming-soon" onClick={showComingSoon}>Terms</a>
        </div>
      </div>
      <div className="copyright">© 2026 EduNova. All Rights Reserved.</div>
    </footer>
  );
}

function showComingSoon(event) {
  event.preventDefault();
  window.alert("This section is coming soon!");
}
