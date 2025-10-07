import { useState, useEffect } from "react";
import "./DarkMode.css";
import "../App.css";

const DarkMode = () => {
  // 1. Initialize theme from localStorage or default to "dark"
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "dark";
  });

  // 2. Use useEffect to apply changes when the 'theme' state changes
  useEffect(() => {
    const body = document.body;
    // Remove old theme class and add the current one
    body.classList.remove("light", "dark");
    body.classList.add(theme);
    // Save the new theme to localStorage
    localStorage.setItem("theme", theme);
  }, [theme]); // This effect runs whenever the 'theme' state changes

  // 3. Simple toggle function to update the state
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <button
      id="darkMode"
      onClick={toggleTheme}
      // The 'clicked' class is now also driven by state
      className={theme === "dark" ? "clicked" : ""}
    ></button>
  );
};

export default DarkMode;
