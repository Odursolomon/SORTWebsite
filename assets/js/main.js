const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-nav-toggle]");
const menu = document.querySelector("[data-nav-menu]");
const year = document.querySelector("[data-year]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      menu.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
  });
}

const updateHeader = () => {
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

document.querySelectorAll('a[href^="#"]:not(.skip)').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  });
});

const revealTargets = [
  ".page-hero__inner",
  ".about-section .section-intro",
  ".about-section .about-copy",
  ".about-visual",
  ".page-section .section-intro",
  ".page-section .about-copy",
  ".section-heading",
  ".service-card",
  ".portfolio-header",
  ".portfolio-card",
  ".page-card",
  ".split-feature > *",
  ".contact-panel",
  ".insight-panel",
  ".process-list div",
  ".cta-panel"
];

const revealElements = document.querySelectorAll(revealTargets.join(","));

revealElements.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${Math.min(index * 60, 240)}ms`);
});

if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.16
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

if (toggle && menu) {
  const closeMenu = () => {
    if (toggle.getAttribute("aria-expanded") === "true") toggle.click();
  };
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", closeMenu);
}

// Only accept known topics. Visitors can change the selection before sending.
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
  const showLabField = () => {
    lab.disabled = inquiry.value !== categories.get("lims");
    lab.parentElement.hidden = lab.disabled;
  };
  inquiry.addEventListener("change", showLabField);
  showLabField();
}
