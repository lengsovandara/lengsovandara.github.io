(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme picker: system (default) / light / dark ---------- */
  const themeOptions = [...document.querySelectorAll("[data-theme-option]")];
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");

  const getPref = () => {
    let p = null;
    try { p = localStorage.getItem("theme"); } catch (e) {}
    return p === "light" || p === "dark" ? p : "system";
  };
  const resolve = (pref) => (pref === "system" ? (systemLight.matches ? "light" : "dark") : pref);

  const applyTheme = (pref, animate) => {
    const theme = resolve(pref);
    if (animate && !reduceMotion && theme !== root.getAttribute("data-theme")) {
      root.classList.add("theme-switching");
      setTimeout(() => root.classList.remove("theme-switching"), 400);
    }
    root.setAttribute("data-theme", theme);
    themeOptions.forEach((btn) => {
      const on = btn.dataset.themeOption === pref;
      btn.setAttribute("aria-checked", String(on));
      btn.tabIndex = on ? 0 : -1;
    });
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0b0d12" : "#f7f8fb");
  };

  const setPref = (pref) => {
    try {
      if (pref === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", pref);
    } catch (e) {}
    applyTheme(pref, true);
  };

  applyTheme(getPref(), false);

  themeOptions.forEach((btn, i) => {
    btn.addEventListener("click", () => setPref(btn.dataset.themeOption));
    // Arrow keys move between options (standard radio group behaviour)
    btn.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = themeOptions[(i + step + themeOptions.length) % themeOptions.length];
      next.focus();
      setPref(next.dataset.themeOption);
    });
  });

  // While "System" is selected, follow OS changes live
  systemLight.addEventListener("change", () => {
    if (getPref() === "system") applyTheme("system", true);
  });

  /* ---------- Header background on scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  /* ---------- Active nav link ---------- */
  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    // Stagger siblings within the same grid
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      const idx = siblings.indexOf(el);
      if (idx > 0) el.style.transitionDelay = `${Math.min(idx, 5) * 80}ms`;
      revealObserver.observe(el);
    });
  }

  /* ---------- Rotating hero text (typewriter) ---------- */
  const rotating = document.querySelector(".rotating");
  if (rotating && !reduceMotion) {
    const words = JSON.parse(rotating.dataset.words || "[]");
    let wordIdx = 0;
    let charIdx = words[0] ? words[0].length : 0;
    let deleting = true;

    const tick = () => {
      const word = words[wordIdx];
      if (deleting) {
        charIdx--;
        rotating.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          return setTimeout(tick, 300);
        }
        return setTimeout(tick, 45);
      }
      const next = words[wordIdx];
      charIdx++;
      rotating.textContent = next.slice(0, charIdx);
      if (charIdx === next.length) {
        deleting = true;
        return setTimeout(tick, 2200);
      }
      setTimeout(tick, 85);
    };
    if (words.length > 1) setTimeout(tick, 2200);
  }

  /* ---------- Project filter ---------- */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".project-card");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
