(() => {
  const book = document.querySelector(".reading-page");
  if (!book) return;
  const links = [...book.querySelectorAll(".reading-rail nav a")];
  const sections = [...book.querySelectorAll(".reading-prose :is(h2, h3, h4)[id]")];
  const menu = book.querySelector(".reading-mobile-outline");
  if (menu) {
    menu.addEventListener("click", event => {
      if (event.target.closest("a[href^='#']")) menu.open = false;
    });
  }

  const scrollables = [...book.querySelectorAll(".table-scroll, .equation-display, .reading-inline-math")];
  for (const el of scrollables) {
    const label = el.classList.contains("table-scroll") ? "Scrollable table" : "Scrollable equation";
    el.dataset.scrollLabel = label;
  }
  function sizeScrollAreas() {
    for (const el of scrollables) {
      if (el.scrollWidth > el.clientWidth + 2) {
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", el.dataset.scrollLabel);
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    }
  }

  let current = "";
  let frame = null;
  function markSection() {
    frame = null;
    const marker = Math.min(window.innerHeight / 3, 172);
    let id = "";
    for (const section of sections) {
      if (section.getBoundingClientRect().top > marker) break;
      id = section.id;
    }
    if (id === current) return;
    current = id;
    for (const link of links) {
      if (link.hash.slice(1) === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function scheduleMark() {
    if (frame === null) frame = requestAnimationFrame(markSection);
  }
  window.addEventListener("scroll", scheduleMark, { passive: true });
  window.addEventListener("resize", () => {
    sizeScrollAreas();
    scheduleMark();
  });
  window.addEventListener("load", () => {
    sizeScrollAreas();
    scheduleMark();
  });
  sizeScrollAreas();
  scheduleMark();
})();
