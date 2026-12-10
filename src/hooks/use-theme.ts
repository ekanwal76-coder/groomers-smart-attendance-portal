"use client";

import { useEffect, useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const useDark = window.localStorage.getItem("groomers-theme") === "dark";
    document.documentElement.classList.toggle("dark", useDark);
    setDark(useDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("groomers-theme", nextDark ? "dark" : "light");
    setDark(nextDark);
  };

  return { dark, toggleTheme };
}
