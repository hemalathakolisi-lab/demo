(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeLabel = document.querySelector(".theme-toggle__label");
  const themeIcon = document.querySelector(".theme-toggle__icon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const year = document.querySelector("#year");
  const fadeItems = document.querySelectorAll(".fade-in");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const setTheme = (theme) => {
    const isDark = theme === "dark";

    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    themeIcon.textContent = isDark ? "☼" : "◐";
    themeColorMeta.setAttribute("content", isDark ? "#121815" : "#F6F1E7");
  };

  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch {
    savedTheme = null;
  }

  setTheme(savedTheme === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The toggle still works when storage is unavailable.
    }
  });

  year.textContent = new Date().getFullYear();

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    fadeItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  fadeItems.forEach((item) => observer.observe(item));
})();