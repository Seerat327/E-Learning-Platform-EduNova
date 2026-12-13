import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import coursesStyles from "../assets/courses.css?url";
import RouteStyles from "../components/RouteStyles";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";
import useEduNova from "../hooks/useEduNova";

const categories = [
  ["fa-code", "Programming", "24 Courses", "blue"],
  ["fa-brain", "Artificial Intelligence", "18 Courses", "purple"],
  ["fa-chart-line", "Data Science", "16 Courses", "green"],
  ["fa-globe", "Web Development", "22 Courses", "orange"],
  ["fa-palette", "Design", "15 Courses", "pink"],
  ["fa-business-time", "Business", "12 Courses", "cyan"],
];

const courses = [
  {
    icon: "fa-brands fa-python",
    art: "programming",
    badge: "BESTSELLER",
    category: "Programming",
    title: "Complete Python Programming Masterclass",
    description:
      "Learn Python from beginner to advanced level with practical projects.",
    rating: "4.9",
    reviews: "2,340",
    hours: "32 Hours",
    lessons: "18 Lessons",
    price: "₹799",
    oldPrice: "₹1,999",
  },
  {
    icon: "fa-solid fa-brain",
    art: "ai",
    badge: "POPULAR",
    category: "Artificial Intelligence",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Master AI and ML concepts with real-world projects and datasets.",
    rating: "4.8",
    reviews: "1,870",
    hours: "40 Hours",
    lessons: "24 Lessons",
    price: "₹999",
    oldPrice: "₹2,499",
  },
  {
    icon: "fa-solid fa-code",
    art: "web",
    badge: "NEW",
    category: "Web Development",
    title: "Full Stack Web Development",
    description:
      "Build modern websites and full-stack applications from scratch.",
    rating: "4.9",
    reviews: "1,250",
    hours: "45 Hours",
    lessons: "30 Lessons",
    price: "₹1,199",
    oldPrice: "₹2,999",
  },
  {
    icon: "fa-solid fa-chart-line",
    art: "data",
    category: "Data Science",
    title: "Data Science & Analytics",
    description: "Learn statistics, Python, visualization and data analysis.",
    rating: "4.7",
    reviews: "980",
    hours: "36 Hours",
    lessons: "21 Lessons",
    price: "₹899",
    oldPrice: "₹2,299",
  },
  {
    icon: "fa-brands fa-java",
    art: "java",
    category: "Programming",
    title: "Java & Object Oriented Programming",
    description:
      "Master Java, OOP concepts and problem-solving techniques.",
    rating: "4.8",
    reviews: "1,420",
    hours: "28 Hours",
    lessons: "20 Lessons",
    price: "₹699",
    oldPrice: "₹1,799",
  },
  {
    icon: "fa-solid fa-pen-ruler",
    art: "design",
    category: "Design",
    title: "UI/UX Design Masterclass",
    description:
      "Learn UI/UX design, Figma and create beautiful digital experiences.",
    rating: "4.9",
    reviews: "760",
    hours: "25 Hours",
    lessons: "16 Lessons",
    price: "₹749",
    oldPrice: "₹1,999",
  },
];

function Courses() {
  const navigate = useNavigate();
  const { loggedIn, enrollments, enroll } = useEduNova();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const visibleCourses = useMemo(() => {
    const search = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesSearch =
        !search ||
        `${course.title} ${course.category} ${course.description}`
          .toLowerCase()
          .includes(search);
      return (
        matchesSearch &&
        (!category || course.category.toLowerCase() === category.toLowerCase())
      );
    });
  }, [category, query]);

  const handleEnrollment = (course) => {
    if (!loggedIn) {
      if (
        window.confirm(
          "Please login first to enroll in a course.\n\nDo you want to login?"
        )
      ) {
        localStorage.setItem("edunovaRedirectAfterLogin", "/courses");
        localStorage.setItem("edunovaSelectedCourse", course.title);
        navigate("/login");
      }
      return;
    }

    if (enrollments.includes(course.title)) {
      window.alert(`You are already enrolled in ${course.title}.`);
      return;
    }

    if (
      !window.confirm(
        `Course: ${course.title}\nPrice: ${course.price}\n\nDo you want to enroll?`
      )
    ) {
      return;
    }

    enroll(course.title);
    window.alert(`Enrollment Successful!\n\nYou are now enrolled in:\n${course.title}`);
  };

  const showAllCourses = () => {
    setQuery("");
    setCategory("");
  };

  return (
    <>
      <RouteStyles href={coursesStyles} />
      <SiteNav />

      <section className="course-hero">
        <div className="hero-content">
          <span className="small-heading">EXPLORE OUR COURSES</span>
          <h1>
            Learn Skills That
            <span> Shape Your Future</span>
          </h1>
          <p>
            Discover high-quality courses designed by industry experts. Learn
            at your own pace and build skills that matter.
          </p>
          <form
            className="search-box"
            onSubmit={(event) => event.preventDefault()}
            role="search"
          >
            <i
              className="fa-solid fa-magnifying-glass"
              aria-hidden="true"
            ></i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for courses..."
              aria-label="Search courses"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      <section className="categories">
        <div className="section-heading">
          <span>LEARN YOUR WAY</span>
          <h2>Explore Categories</h2>
          <p>Choose from a wide range of subjects and start learning today.</p>
        </div>
        <div className="category-container">
          {categories.map(([icon, name, count, color]) => (
            <button
              className="category-card"
              key={name}
              type="button"
              onClick={() => {
                setCategory(category === name ? "" : name);
                document
                  .querySelector(".courses-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-pressed={category === name}
              style={{ background: "white", fontFamily: "inherit", cursor: "pointer" }}
            >
              <div className={`category-icon ${color}`}>
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
              </div>
              <h3>{name}</h3>
              <p>{count}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="courses-section">
        <div className="course-header">
          <div>
            <span className="section-label">TOP COURSES</span>
            <h2>Popular Courses</h2>
            <p>Learn from courses loved by thousands of students.</p>
          </div>
          <button className="view-all" type="button" onClick={showAllCourses}>
            View All <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>

        <div className="course-grid">
          {visibleCourses.map((course) => {
            const isEnrolled = enrollments.includes(course.title);
            return (
              <article className="course-card" key={course.title}>
                <div className={`course-image ${course.art}`}>
                  <i className={course.icon} aria-hidden="true"></i>
                  {course.badge && (
                    <span className="course-badge">{course.badge}</span>
                  )}
                </div>
                <div className="course-info">
                  <div className="course-category">
                    {course.category.toUpperCase()}
                  </div>
                  <h3>{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  <div className="course-rating">
                    <strong>{course.rating}</strong>
                    <span className="stars" aria-label="5 stars">
                      ★★★★★
                    </span>
                    <span>({course.reviews})</span>
                  </div>
                  <div className="course-details">
                    <span>
                      <i className="fa-regular fa-clock" aria-hidden="true"></i>
                      {course.hours}
                    </span>
                    <span>
                      <i
                        className="fa-solid fa-layer-group"
                        aria-hidden="true"
                      ></i>
                      {course.lessons}
                    </span>
                  </div>
                  <div className="course-bottom">
                    <div className="price">
                      {course.price}
                      <del>{course.oldPrice}</del>
                    </div>
                    <button
                      type="button"
                      className="enroll-btn"
                      onClick={() => handleEnrollment(course)}
                      disabled={isEnrolled}
                    >
                      {isEnrolled ? "Enrolled ✓" : "Enroll"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {visibleCourses.length === 0 && (
          <p className="no-results" role="status">
            No courses found. Try another search or category.
          </p>
        )}
      </section>

      <section className="cta">
        <div className="cta-content">
          <div className="cta-icon">
            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
          </div>
          <h2>Ready to Start Learning?</h2>
          <p>
            Join thousands of learners and start building your future today.
          </p>
          <Link to="/explore-courses">
            Explore Courses
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Link>
          <Link to="/explore">Browse the full catalog</Link>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

export default Courses;
