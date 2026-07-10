import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export const ThemeProvider = ({ children }: TaskContextProviderProps) => {
  const [isDark, setIsDark] = useState(localStorage.getItem("App") === "dark");

  const toggleTheme = () => {
    const App = isDark ? "light" : "dark";
    setIsDark(!isDark);
    localStorage.setItem("App", App);
    const newApp = localStorage.getItem("App") || "";
    document.documentElement.setAttribute("data-App", newApp);
  };

  return (
    <ThemeContext value={{ isDark, toggleTheme }}>{children}</ThemeContext>
  );
};
