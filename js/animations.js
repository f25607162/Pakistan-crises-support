document.addEventListener("DOMContentLoaded", () => {
  // Elements to reveal on scroll
  const selectors = [
    ".hero",
    ".hero-panel",
    ".card",
    ".weather-card",
    ".chat-panel",
    ".chat-window",
    ".table",
    ".notice",
    ".page h2",
    ".page p",
    ".tag"
  ];

  const elements = document.querySelectorAll(selectors.join(","));
  elements.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("in-view"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
  }

  // Page transition overlay
  const TRANSITION_TYPE = "wipe"; // 'wipe' or 'loader'
  const overlay = document.createElement("div");
  overlay.className = `page-transition ${TRANSITION_TYPE}`;
  overlay.innerHTML = TRANSITION_TYPE === "wipe"
    ? '<div class="pt-wipe" aria-hidden="true"></div>'
    : '<div class="pt-loader" aria-hidden="true"></div>';
  document.body.appendChild(overlay);

  // Hide overlay shortly after load
  requestAnimationFrame(() => setTimeout(() => overlay.classList.add("pt-hidden"), 120));

  // Intercept internal link clicks and animate before navigation
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (!a) return;

    const href = a.getAttribute("href");
    if (!href) return;
    if (href.startsWith("mailto:") || href.startsWith("tel:") || a.target === "_blank" || a.hasAttribute("download")) return;

    let url;
    try { url = new URL(href, location.href); } catch (e) { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash && url.hash !== "") return;

    ev.preventDefault();
    overlay.classList.remove("pt-hidden");
    const wait = TRANSITION_TYPE === "wipe" ? 480 : 520;
    setTimeout(() => { location.href = url.href; }, wait);
  });
});
