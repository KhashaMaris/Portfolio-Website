/* ============================================================
   SITE SCRIPT — you usually don't need to edit this file.
   It does three small things:
     1. Opens/closes the mobile menu (and closes it on Escape
        or when you tap a link).
     2. Stops placeholder links (href="#") from jumping to the top.
        Give a link a real URL and this no longer affects it.
     3. Writes the current year into the footer.
   ============================================================ */
(function () {
  "use strict";

  // 1. Mobile menu

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-list");

  if (toggle && menu) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      menu.classList.toggle("is-open", !isOpen);
    });

    menu.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // 2. Placeholder links (href="#") show "coming soon" — don't let them jump to the top.
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest('a[href="#"]');
    if (link) event.preventDefault();
  });

  // 3. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
