// SORT website scripts. No inline code anywhere, so the strict Content-Security-Policy stays in place.
(function () {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Header gets a soft shadow once the page scrolls.
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Phone menu.
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      menu.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target instanceof HTMLAnchorElement) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 1101px)").addEventListener("change", () => setOpen(false));
  }

  // Fade-up on scroll. Content stays visible if scripts or observers are unavailable.
  const items = document.querySelectorAll(".rv");
  if (items.length) {
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      items.forEach((el) => io.observe(el));
    }
  }

  // Contact form: only accept known topics. Visitors can change the selection before sending.
  // Keep these topic values in sync with the options in contact.html.
  const inquiry = document.querySelector("#inquiry_type");
  if (inquiry) {
    const categories = new Map([
      ["training", "Training or technical support"],
      ["partner", "Partnership"],
      ["research", "Research and evaluation"],
      ["lims", "SORTLIMS laboratory systems"]
    ]);
    const category = categories.get(new URLSearchParams(window.location.search).get("topic"));
    if (category && !inquiry.value) inquiry.value = category;
    const lab = document.querySelector("#lab_type");
    if (lab) {
      const showLabField = () => {
        lab.disabled = inquiry.value !== categories.get("lims");
        lab.parentElement.hidden = lab.disabled;
      };
      inquiry.addEventListener("change", showLabField);
      showLabField();
    }
  }
})();
