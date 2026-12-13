import { useState } from "react";
import { Link } from "react-router-dom";
import contactStyles from "../assets/contact.css?url";
import RouteStyles from "../components/RouteStyles";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";

const faqs = [
  {
    question: "How do I enroll in a course?",
    answer:
      "Browse our courses, choose the course you want, and click the Enroll button to get started.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Yes. EduNova courses are designed to let you learn whenever and wherever you want.",
  },
  {
    question: "Do I receive a certificate?",
    answer:
      "Yes. You receive a certificate after successfully completing an eligible course.",
  },
  {
    question: "How can I contact support?",
    answer:
      "You can contact our support team using the form above or through our support email.",
  },
];

function Contact() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim().toLowerCase();
    const subject = String(values.get("subject") || "");
    const message = String(values.get("message") || "").trim();

    if (!name) {
      setMessageType("error");
      setFormMessage("Please enter your name.");
      form.elements.namedItem("name").focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessageType("error");
      setFormMessage("Please enter a valid email address.");
      form.elements.namedItem("email").focus();
      return;
    }

    if (!subject) {
      setMessageType("error");
      setFormMessage("Please select a subject.");
      form.elements.namedItem("subject").focus();
      return;
    }

    if (message.length < 10) {
      setMessageType("error");
      setFormMessage("Message should contain at least 10 characters.");
      form.elements.namedItem("message").focus();
      return;
    }

    const storedMessages = localStorage.getItem("edunovaMessages");
    let messages = [];
    if (storedMessages) {
      try {
        const parsedMessages = JSON.parse(storedMessages);
        if (!Array.isArray(parsedMessages)) {
          setMessageType("error");
          setFormMessage("Unable to save your message. Please try again.");
          console.error("EduNova contact messages are not stored as a list.");
          return;
        }
        messages = parsedMessages;
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        setMessageType("error");
        setFormMessage("Unable to save your message. Please try again.");
        console.error("EduNova contact messages contain invalid JSON.", error);
        return;
      }
    }

    messages.push({
      name,
      email,
      subject,
      message,
      date: new Date().toLocaleString(),
    });

    try {
      localStorage.setItem("edunovaMessages", JSON.stringify(messages));
    } catch (error) {
      setMessageType("error");
      setFormMessage("Unable to save your message. Please try again.");
      console.error("Unable to save the EduNova contact message.", error);
      return;
    }

    setMessageType("success");
    setFormMessage(
      `Message sent successfully! Thank you, ${name}. Our team will get back to you soon.`
    );
    form.reset();
  };

  return (
    <>
      <RouteStyles href={contactStyles} />
      <SiteNav />

      <section className="contact-hero">
        <div className="hero-content">
          <span>GET IN TOUCH</span>
          <h1>
            We&apos;d Love to
            <span> Hear From You</span>
          </h1>
          <p>
            Have a question, suggestion or need help? Our team is here to help
            you.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <span className="section-label">CONTACT US</span>
          <h2>
            Let&apos;s Start a
            <span> Conversation</span>
          </h2>
          <p className="intro">
            Whether you have a question about our courses, need technical
            support, or simply want to say hello, feel free to reach out.
          </p>

          <div className="info-card">
            <div className="info-icon">
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            </div>
            <div>
              <h3>Email Us</h3>
              <p>support@edunova.com</p>
              <small>We usually reply within 24 hours.</small>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
            </div>
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
              <small>Monday - Friday, 9 AM - 6 PM</small>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            </div>
            <div>
              <h3>Our Office</h3>
              <p>Chandigarh, India</p>
              <small>Visit us during working hours.</small>
            </div>
          </div>

          <div className="contact-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              {[
                ["fa-instagram", "Instagram"],
                ["fa-facebook-f", "Facebook"],
                ["fa-linkedin-in", "LinkedIn"],
                ["fa-youtube", "YouTube"],
              ].map(([icon, label]) => (
                <a href={`#${label.toLowerCase()}`} key={label} aria-label={label}>
                  <i className={`fa-brands ${icon}`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-form">
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and we&apos;ll get back to you.</p>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <select id="contact-subject" name="subject" defaultValue="" required>
                <option value="">Select a subject</option>
                <option>Course Enquiry</option>
                <option>Technical Support</option>
                <option>Payment Issue</option>
                <option>Partnership</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>
            <button type="submit" className="send-btn">
              Send Message
              <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
            {formMessage && (
              <p
                className="form-status"
                role="status"
                aria-live="polite"
                data-status={messageType}
                style={{
                  color: messageType === "success" ? "#16a34a" : "#dc2626",
                  fontSize: "12px",
                  marginTop: "12px",
                }}
              >
                {formMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-heading">
          <span>NEED HELP?</span>
          <h2>Frequently Asked Questions</h2>
          <p>Find quick answers to some common questions.</p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div className="faq-card" key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  style={{
                    width: "100%",
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <h3>{faq.question}</h3>
                  <i
                    className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"}`}
                    aria-hidden="true"
                  ></i>
                </button>
                {isOpen && <p>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <div className="cta-icon">
            <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
          </div>
          <h2>Ready to Start Learning?</h2>
          <p>Explore our courses and start building skills for your future.</p>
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

export default Contact;
