import { useEffect, useState } from "react";
import EduNovaContext from "./EduNovaContext";

function readStoredJson(key, fallback) {
  const value = localStorage.getItem(key);
  if (value === null) return fallback;

  try {
    const parsed = JSON.parse(value);
    if (key === "edunovaEnrollments" && !Array.isArray(parsed)) {
      console.warn(`Ignoring invalid EduNova data in "${key}".`);
      return fallback;
    }
    return parsed;
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.warn(`Ignoring invalid EduNova data in "${key}".`, error);
      return fallback;
    }

    throw error;
  }
}

export function EduNovaProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    readStoredJson("edunovaCurrentUser", null)
  );
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem("edunovaLoggedIn") === "true"
  );
  const [enrollments, setEnrollments] = useState(() =>
    readStoredJson("edunovaEnrollments", [])
  );

  useEffect(() => {
    const syncStoredState = (event) => {
      if (event.key === "edunovaCurrentUser" || event.key === null) {
        setCurrentUser(readStoredJson("edunovaCurrentUser", null));
      }
      if (event.key === "edunovaLoggedIn" || event.key === null) {
        setLoggedIn(localStorage.getItem("edunovaLoggedIn") === "true");
      }
      if (event.key === "edunovaEnrollments" || event.key === null) {
        setEnrollments(readStoredJson("edunovaEnrollments", []));
      }
    };

    window.addEventListener("storage", syncStoredState);
    return () => window.removeEventListener("storage", syncStoredState);
  }, []);

  const createAccount = (user) => {
    localStorage.setItem("edunovaUser", JSON.stringify(user));
  };

  const login = (user, remember) => {
    localStorage.setItem("edunovaLoggedIn", "true");
    localStorage.setItem("edunovaCurrentUser", JSON.stringify(user));
    if (remember) {
      localStorage.setItem("edunovaRemember", "true");
    } else {
      localStorage.removeItem("edunovaRemember");
    }
    setCurrentUser(user);
    setLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("edunovaLoggedIn");
    localStorage.removeItem("edunovaCurrentUser");
    localStorage.removeItem("edunovaRemember");
    setCurrentUser(null);
    setLoggedIn(false);
  };

  const enroll = (courseName) => {
    const updatedEnrollments = [...new Set([...enrollments, courseName])];
    localStorage.setItem(
      "edunovaEnrollments",
      JSON.stringify(updatedEnrollments)
    );
    setEnrollments(updatedEnrollments);
  };

  return (
    <EduNovaContext.Provider
      value={{
        currentUser,
        loggedIn,
        enrollments,
        createAccount,
        login,
        logout,
        enroll,
      }}
    >
      {children}
    </EduNovaContext.Provider>
  );
}
