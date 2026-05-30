"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** Switches between "Elysian Access" (dark) and "Light Premium" themes. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hans-theme");
    const isLight = stored === "light";
    setLight(isLight);
    document.documentElement.classList.toggle("theme-light", isLight);
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("theme-light", next);
    localStorage.setItem("hans-theme", next ? "light" : "dark");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-primary"
    >
      <Icon name={light ? "dark_mode" : "light_mode"} size={22} />
    </button>
  );
}
