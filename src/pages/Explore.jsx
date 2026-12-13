import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import exploreStyles from "../assets/explore.css?url";
import RouteStyles from "../components/RouteStyles";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";
import useEduNova from "../hooks/useEduNova";

const courses = [
  {
    title: "Complete Python Programming Masterclass",
    category: "Programming",
    description:
      "Learn Python from basics to advanced concepts with practical projects.",
    icon: "fa-brands fa-python",
    art: "python",
    badge: "BESTSELLER",
    rating: 4.9,
    reviews: "2,340",
    hours: 32,
    level: "Beginner",
    price: 799,
    oldPrice: 1999,
    popularity: 2340,
    added: 4,
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    category: "Artificial Intelligence",
    description:
      "Master AI and machine learning concepts with real-world applications.",
    icon: "fa-solid fa-brain",
    art: "ai",
    badge: "POPULAR",
    rating: 4.8,
    reviews: "1,870",
    hours: 40,
    level: "Intermediate",
    price: 999,
    oldPrice: 2499,
    popularity: 1870,
    added: 5,
  },
  {
    title: "Full Stack Web Development",
    category: "Web Development",
    description: "Build modern responsive websites and full-stack applications.",
    icon: "fa-solid fa-code",
    art: "web",
    badge: "NEW",
    rating: 4.9,
    reviews: "1,250",
    hours: 45,
    level: "Intermediate",
    price: 1199,
    oldPrice: 2999,
    popularity: 1250,
    added: 8,
  },
  {
    title: "Data Science & Analytics",
    category: "Data Science",
    description: "Learn Python, statistics, visualization and data analysis.",
    icon: "fa-solid fa-chart-line",
    art: "data",
    rating: 4.7,
    reviews: "980",
    hours: 36,
    level: "Intermediate",
    price: 899,
    oldPrice: 2299,
    popularity: 980,
    added: 3,
  },
  {
    title: "Java & Object Oriented Programming",
    category: "Programming",
    description: "Master Java, OOP concepts and problem-solving skills.",
    icon: "fa-brands fa-java",
    art: "java",
    rating: 4.8,
    reviews: "1,420",
    hours: 28,
    level: "Beginner",
    price: 699,
    oldPrice: 1799,
    popularity: 1420,
    added: 2,
  },
  {
    title: "UI/UX Design Masterclass",
    category: "Design",
    description: "Learn UI/UX design, Figma and create beautiful experiences.",
    icon: "fa-solid fa-pen-ruler",
    art: "design",
    rating: 4.9,
    reviews: "760",
    hours: 25,
    level: "Beginner",
    price: 749,
    oldPrice: 1999,
    popularity: 760,
    added: 6,
  },
  {
    title: "SQL & Database Management",
    category: "Data & Database",
    description: "Learn SQL queries, database design, joins and data management.",
    icon: "fa-solid fa-database",
    art: "sql",
    rating: 4.8,
    reviews: "890",
    hours: 20,
    level: "Beginner",
    price: 599,
    oldPrice: 1499,
    popularity: 890,
    added: 1,
  },
  {
    title: "JavaScript From Beginner to Advanced",
    category: "Web Development",
    description: "Build interactive websites using modern JavaScript.",
    icon: "fa-brands fa-js",
    art: "javascript",
    rating: 4.9,
    reviews: "1,680",
    hours: 30,
    level: "Intermediate",
    price: 849,
    oldPrice: 2099,
    popularity: 1680,
    added: 7,
  },
];

const filterGroups = [
  {
    title: "Categories",
    values: [
      ["Programming", "24"],
      ["Web Development", "22"],
      ["Artificial Intelligence", "18"],
      ["Data Science", "16"],
      ["Design", "15"],
      ["Business", "12"],
    ],
  },
  {
    title: "Level",
    values: [
      ["Beginner", "45"],
      ["Intermediate", "38"],
      ["Advanced", "20"],
    ],
  },
];

function Explore() {
  const navigate = useNavigate();
  const { loggedIn, enrollments, enroll } = useEduNova();
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [prices, setPrices] = useState([]);
  const [sort, setSort] = useState("popular");

  const visibleCourses = useMemo(() => {
    const search = query.trim().toLowerCase();
    const minimumRating = ratings.length ? Math.min(...ratings) : 0;
    const filtered = courses.filter((course) => {
      const matchesSearch =
        !search ||
        `${course.title} ${course.category} ${course.description}`
          .toLowerCase()
          .includes(search);
      const matchesCategory =
        categories.length === 0 || categories.includes(course.category);
      const matchesLevel = levels.length === 0 || levels.includes(course.level);
      const matchesRating = course.rating >= minimumRating;
      const matchesPrice =
        prices.length === 0 ||
        (prices.includes("Paid") && course.price > 0) ||
        (prices.includes("Free") && course.price === 0);
      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel &&
        matchesRating &&
        matchesPrice
      );
    });

    return filtered.sort((first, second) => {
      if (sort === "rating") return second.rating - first.rating;
      if (sort === "newest") return second.added - first.added;
      if (sort === "price-low") return first.price - second.price;
      if (sort === "price-high") return second.price - first.price;
      return second.popularity - first.popularity;
    });
  }, [categories, levels, prices, query, ratings, sort]);

  const toggleFilter = (value, selected, update) => {
    update(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setCategories([]);
    setLevels([]);
    setRatings([]);
    setPrices([]);
    setSort("popular");
  };

  const handleCourse = (course) => {
    if (!loggedIn) {
      if (
        window.confirm(
          "Please login first to enroll in this course.\n\nDo you want to go to Login?"
        )
      ) {
        localStorage.setItem("edunovaRedirectAfterLogin", "/explore");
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
        `Course: ${course.title}\nPrice: ₹${course.price.toLocaleString("en-IN")}\n\nDo you want to enroll?`
      )
    ) {
      return;
    }

    enroll(course.title);
    window.alert(`Enrollment Successful!\n\nYou are now enrolled in:\n${course.title}`);
  };

  return (
    <>
      <RouteStyles href={exploreStyles} />
      <SiteNav />

      <section className="explore-hero">
        <div className="hero-content">
          <span>EXPLORE EDUNOVA</span>
          <h1>
            Find the Right Course
            <strong>For Your Future</strong>
          </h1>
          <p>
            Explore hundreds of courses designed to help you learn new skills,
            grow your career and achieve your goals.
          </p>
          <form
            className="search-box"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <i
              className="fa-solid fa-magnifying-glass"
              aria-hidden="true"
            ></i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What do you want to learn?"
              aria-label="Search courses"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      <section className="explore-section">
        <aside className="filters" aria-label="Course filters">
          <div className="filter-header">
            <h3>Filters</h3>
            <button type="button" onClick={clearFilters}>
              Clear All
            </button>
          </div>

          {filterGroups.map((group) => {
            const selected = group.title === "Categories" ? categories : levels;
            const update =
              group.title === "Categories" ? setCategories : setLevels;
            return (
              <div className="filter-group" key={group.title}>
                <h4>{group.title}</h4>
                {group.values.map(([value, count]) => (
                  <label key={value}>
                    <input
                      type="checkbox"
                      checked={selected.includes(value)}
                      onChange={() => toggleFilter(value, selected, update)}
                    />
                    {value}
                    <span>{count}</span>
                  </label>
                ))}
              </div>
            );
          })}

          <div className="filter-group">
            <h4>Rating</h4>
            {[
              [4.5, "★★★★★", "4.5 & above"],
              [4, "★★★★☆", "4.0 & above"],
            ].map(([value, stars, label]) => (
              <label key={value}>
                <input
                  type="checkbox"
                  checked={ratings.includes(value)}
                  onChange={() => toggleFilter(value, ratings, setRatings)}
                />
                <span className="stars">{stars}</span>
                <small>{label}</small>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Price</h4>
            {["Free", "Paid"].map((value) => (
              <label key={value}>
                <input
                  type="checkbox"
                  checked={prices.includes(value)}
                  onChange={() => toggleFilter(value, prices, setPrices)}
                />
                {value}
              </label>
            ))}
          </div>
        </aside>

        <main className="courses-area">
          <div className="course-top">
            <div>
              <h2>All Courses</h2>
              <p>{visibleCourses.length} courses shown</p>
            </div>
            <label className="sort-label">
              <span className="sr-only">Sort courses</span>
              <select
                className="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          <div className="course-grid">
            {visibleCourses.map((course) => {
              const isEnrolled = enrollments.includes(course.title);
              return (
                <article className="course-card" key={course.title}>
                  <div className={`course-image ${course.art}`}>
                    <i className={course.icon} aria-hidden="true"></i>
                    {course.badge && <span>{course.badge}</span>}
                  </div>
                  <div className="course-info">
                    <small>{course.category.toUpperCase()}</small>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="rating">
                      <b>{course.rating.toFixed(1)}</b>
                      <span aria-label="5 stars">★★★★★</span>
                      <em>({course.reviews})</em>
                    </div>
                    <div className="details">
                      <span>
                        <i className="fa-regular fa-clock" aria-hidden="true"></i>
                        {course.hours} Hours
                      </span>
                      <span>
                        <i className="fa-solid fa-signal" aria-hidden="true"></i>
                        {course.level}
                      </span>
                    </div>
                    <div className="course-bottom">
                      <div className="price">
                        ₹{course.price.toLocaleString("en-IN")}
                        <del>₹{course.oldPrice.toLocaleString("en-IN")}</del>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCourse(course)}
                        disabled={isEnrolled}
                      >
                        {isEnrolled ? "Enrolled ✓" : "View Course"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCourses.length === 0 && (
            <p id="noResults" role="status">
              No courses found. Clear filters or change your search.
            </p>
          )}

          <div className="pagination" aria-label="Course pages">
            <button className="previous" type="button" disabled aria-label="Previous page">
              <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <button className="page active" type="button" aria-current="page">
              1
            </button>
            <button className="page" type="button" disabled>
              2
            </button>
            <button className="page" type="button" disabled>
              3
            </button>
            <span>...</span>
            <button className="page" type="button" disabled>
              12
            </button>
            <button className="next" type="button" disabled aria-label="Next page">
              <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
        </main>
      </section>

      <section className="cta">
        <div className="cta-content">
          <div className="cta-icon">
            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
          </div>
          <h2>Can&apos;t Find What You&apos;re Looking For?</h2>
          <p>
            New courses are added regularly. Start exploring and find your
            perfect course.
          </p>
          <button type="button" onClick={() => navigate("/contact")}>
            Contact Us
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

export default Explore;
