/* ==========================================================================
   Denmar C. Espestan — Portfolio behaviour
   Vanilla JavaScript, no dependencies. Everything is progressive enhancement.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  var THEME_KEY = "de-theme";
  var themeToggles = Array.prototype.slice.call(document.querySelectorAll("[data-theme-toggle]"));

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var isDark = theme === "dark";

    themeToggles.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }

  var initialTheme = savedTheme
    ? savedTheme
    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  applyTheme(initialTheme);

  themeToggles.forEach(function (button) {
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  });

  /* ---------- Full-screen mobile menu ---------- */
  var menu = document.getElementById("mobileMenu");
  var menuToggle = document.getElementById("menuToggle");

  function setMenu(open) {
    if (!menu || !menuToggle) return;

    var focusWasInside = menu.contains(document.activeElement);

    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));

    if (open) {
      menu.removeAttribute("inert");
    } else {
      menu.setAttribute("inert", "");
    }

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      window.setTimeout(function () {
        var firstLink = menu.querySelector("a");
        if (firstLink) firstLink.focus();
      }, 60);
    } else if (focusWasInside) {
      menuToggle.focus();
    }
  }

  if (menu && menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1199 && menu.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Active section navigation ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));

  if (navLinks.length && "IntersectionObserver" in window) {
    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(function (section, index, list) {
        return section && list.indexOf(section) === index;
      });

    var visible = {};

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });

      // When nothing sits in the reading band (for example at the hero), clear
      // the active state rather than leaving the last visited link highlighted.
      var active = sections.filter(function (section) {
        return visible[section.id];
      }).pop();

      navLinks.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          Boolean(active) && link.getAttribute("href") === "#" + active.id
        );
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var ticking = false;

    var revealPass = function () {
      ticking = false;
      var limit = window.innerHeight * 0.94;
      for (var i = revealItems.length - 1; i >= 0; i--) {
        var el = revealItems[i];
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
          revealItems.splice(i, 1);
        }
      }
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(revealPass);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    revealPass();
  }

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copyEmail");
  var feedback = document.getElementById("copyFeedback");

  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      var done = function () {
        feedback.textContent = "Email address copied — " + email;
        window.setTimeout(function () { feedback.textContent = ""; }, 4000);
      };
      var fail = function () {
        feedback.textContent = "Copy failed. Email: " + email;
      };

      var legacyCopy = function () {
        var field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try { document.execCommand("copy"); done(); } catch (e) { fail(); }
        document.body.removeChild(field);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(legacyCopy);
      } else {
        legacyCopy();
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
