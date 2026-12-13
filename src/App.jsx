import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { EduNovaProvider } from "./context/EduNovaProvider";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import Explore from "./pages/Explore";
import ExploreCourses from "./pages/ExploreCourses";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const pageTitles = {
  "/": "EduNova | E-Learning Platform",
  "/about": "EduNova | About Us",
  "/courses": "EduNova | Courses",
  "/explore": "EduNova | Explore Courses",
  "/explore-courses": "Explore Courses | EduNova",
  "/contact": "EduNova | Contact Us",
  "/login": "EduNova | Login",
  "/signup": "EduNova | Sign Up",
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || pageTitles["/"];
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <EduNovaProvider>
      <BrowserRouter>
        <RouteEffects />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/explore-courses" element={<ExploreCourses />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </EduNovaProvider>
  );
}

export default App;
