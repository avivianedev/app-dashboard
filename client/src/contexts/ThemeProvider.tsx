import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export const ThemeProvider = ({ children }: TaskContextProviderProps) => {
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark",
  );

  const toggleTheme = () => {
    const theme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    localStorage.setItem("theme", theme);
    const newtheme = localStorage.getItem("theme") || "";
    document.documentElement.setAttribute("data-theme", newtheme);
  };

  return (
    <ThemeContext value={{ isDark, toggleTheme }}>{children}</ThemeContext>
  );
};
