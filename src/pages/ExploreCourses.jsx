import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import exploreCoursesStyles from "../assets/explore-courses.css?url";
import RouteStyles from "../components/RouteStyles";
import SiteNav from "../components/SiteNav";
import useEduNova from "../hooks/useEduNova";

const categories = [
  ["all", "All Courses"],
  ["programming", "💻 Programming"],
  ["ai", "🤖 AI & ML"],
  ["web", "🌐 Web Development"],
  ["data", "📊 Data Science"],
];

const courses = [
  {
    title: "Python Programming",
    category: "programming",
    tag: "Programming",
    art: "python",
    icon: "fa-brands fa-python",
    description:
      "Learn Python from basics to advanced concepts with practical coding examples.",
    rating: "4.9",
    students: "2.5k Students",
    price: "₹999",
  },
  {
    title: "Artificial Intelligence",
    category: "ai",
    tag: "AI & ML",
    art: "ai",
    icon: "fa-solid fa-brain",
    description:
      "Understand AI concepts, machine learning algorithms and real-world applications.",
    rating: "4.8",
    students: "1.8k Students",
    price: "₹1,499",
  },
  {
    title: "Full Stack Web Development",
    category: "web",
    tag: "Web Development",
    art: "web",
    icon: "fa-solid fa-code",
    description:
      "Build modern websites using HTML, CSS, JavaScript and backend technologies.",
    rating: "4.9",
    students: "3.1k Students",
    price: "₹1,999",
  },
  {
    title: "Data Science",
    category: "data",
    tag: "Data Science",
    art: "data",
    icon: "fa-solid fa-chart-line",
    description:
      "Learn data analysis, statistics, visualization and machine learning techniques.",
    rating: "4.7",
    students: "2.2k Students",
    price: "₹1,799",
  },
  {
    title: "Java Programming",
    category: "programming",
    tag: "Programming",
    art: "java",
    icon: "fa-brands fa-java",
    description:
      "Master Java programming and object-oriented programming concepts.",
    rating: "4.8",
    students: "1.9k Students",
    price: "₹1,199",
  },
  {
    title: "UI/UX Design",
    category: "web",
    tag: "Design",
    art: "design",
    icon: "fa-solid fa-pen-ruler",
    description:
      "Learn how to create attractive, user-friendly and modern digital experiences.",
    rating: "4.9",
    students: "1.5k Students",
    price: "₹899",
  },
];

function ExploreCourses() {
  const navigate = useNavigate();
  const { loggedIn, enrollments, enroll } = useEduNova();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const visibleCourses = useMemo(() => {
    const search = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        category === "all" || course.category === category;
      const matchesSearch =
        !search ||
        `${course.title} ${course.category} ${course.description}`
          .toLowerCase()
          .includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  const handleCourse = (course) => {
    if (!loggedIn) {
      if (
        window.confirm(
          "Please login first to enroll in this course.\n\nDo you want to go to Login?"
        )
      ) {
        localStorage.setItem("edunovaRedirectAfterLogin", "/explore-courses");
        localStorage.setItem("edunovaSelectedCourse", course.title);
        navigate("/login");
      }
      return;
    }

    if (enrollments.includes(course.title)) {
      window.alert(`You are already enrolled in ${course.title}!`);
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

  return (
    <>
      <RouteStyles href={exploreCoursesStyles} />
      <SiteNav showSignup={false} loginLabel="Login" />

      <section className="hero">
        <div className="hero-content">
          <p className="small-heading">LEARN • GROW • SUCCEED</p>
          <h1>
            Explore Our <span>Courses</span>
          </h1>
          <p>
            Discover high-quality courses designed to build your skills,
            strengthen your knowledge and prepare you for the future.
          </p>
          <form
            className="search-box"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for a course..."
              aria-label="Search courses"
            />
            <button type="submit">🔍 Search</button>
          </form>
        </div>
      </section>

      <section className="categories">
        <h2>Explore by Category</h2>
        <div className="category-container">
          {categories.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`category ${category === id ? "active" : ""}`}
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="courses-section">
        <div className="section-heading">
          <div>
            <p>POPULAR LEARNING PATHS</p>
            <h2>Find the Right Course for You</h2>
          </div>
          <span id="courseCount">{visibleCourses.length} Courses</span>
        </div>

        <div className="course-grid">
          {visibleCourses.map((course) => {
            const isEnrolled = enrollments.includes(course.title);
            return (
              <article className="course-card" key={course.title}>
                <div className={`course-image ${course.art}`}>
                  <i className={course.icon} aria-hidden="true"></i>
                </div>
                <div className="course-content">
                  <span className="tag">{course.tag}</span>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="course-info">
                    <span>⭐ {course.rating}</span>
                    <span>👥 {course.students}</span>
                  </div>
                  <div className="course-bottom">
                    <strong>{course.price}</strong>
                    <button
                      type="button"
                      onClick={() => handleCourse(course)}
                      disabled={isEnrolled}
                    >
                      {isEnrolled ? "Enrolled ✓" : "Explore"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visibleCourses.length === 0 && (
          <p id="noResults" role="status" style={{ display: "block" }}>
            No courses found.
          </p>
        )}
      </section>

      <section className="cta">
        <h2>Start Learning Today</h2>
        <p>
          Choose a course, build your skills and take the next step towards your
          career.
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Explore Courses
        </button>
      </section>

      <footer>
        <div className="logo">
          Edu<span>Nova</span>
        </div>
        <p>© 2026 EduNova. Learn Anytime, Anywhere.</p>
      </footer>
    </>
  );
}

export default ExploreCourses;
