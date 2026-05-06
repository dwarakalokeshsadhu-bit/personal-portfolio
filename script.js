const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const mobileNav = document.querySelector("#mobileNav");
const topButton = document.querySelector("#topButton");
const siteHeader = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const interactiveSelector = [
  ".hero-visual",
  ".skill-card",
  ".project-card",
  ".timeline-item",
  ".credential-card",
  ".certificate-card",
  ".certification-card",
  ".contact-panel",
  ".contact-form"
].join(", ");
const interactiveCards = [...document.querySelectorAll(interactiveSelector)];
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const titleSelector = ".reveal h1, .reveal h2, .reveal h3, .reveal .eyebrow";

const prepareStaggeredTitles = () => {
  document.querySelectorAll(titleSelector).forEach((title) => {
    const text = title.textContent.trim();

    if (!text || title.dataset.staggered === "true") return;

    title.dataset.staggered = "true";
    title.classList.add("stagger-title");
    title.setAttribute("aria-label", text);
    title.textContent = "";

    text.split(/\s+/).forEach((word, index, words) => {
      const span = document.createElement("span");
      span.className = "stagger-word";
      span.style.setProperty("--word-index", index);
      span.setAttribute("aria-hidden", "true");
      span.textContent = word;
      title.appendChild(span);

      if (index < words.length - 1) {
        title.appendChild(document.createTextNode(" "));
      }
    });
  });
};

interactiveCards.forEach((card) => card.classList.add("interactive-card"));
prepareStaggeredTitles();

const updateHeaderState = () => {
  siteHeader?.classList.toggle("scrolled", window.scrollY > 20);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

if (canHover) {
  const cursorGlow = document.createElement("div");
  cursorGlow.className = "cursor-glow";
  document.body.appendChild(cursorGlow);

  window.addEventListener("pointermove", (event) => {
    cursorGlow.classList.add("visible");
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  window.addEventListener("pointerleave", () => {
    cursorGlow.classList.remove("visible");
  });

  interactiveCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const tiltX = ((50 - y) / 50) * 4;
      const tiltY = ((x - 50) / 50) * 4;

      card.style.setProperty("--spotlight-x", `${x}%`);
      card.style.setProperty("--spotlight-y", `${y}%`);
      card.style.setProperty("--tilt-x", `${tiltX}deg`);
      card.style.setProperty("--tilt-y", `${tiltY}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
  });
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme !== "dark") {
  root.classList.add("light");
}

themeToggle?.addEventListener("click", () => {
  root.classList.toggle("light");
  localStorage.setItem("portfolio-theme", root.classList.contains("light") ? "light" : "dark");
});

menuToggle?.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
});

mobileNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mobileNav.classList.remove("open");
  }
});

topButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

sections.forEach((section) => navObserver.observe(section));
