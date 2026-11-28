(() => {
  const filters = [...document.querySelectorAll(".filter-bar button")];
  const cards = [...document.querySelectorAll(".cards .card")];
  const count = document.querySelector(".count");
  for (const filter of filters) {
    filter.addEventListener("click", () => {
      filters.forEach(x => x.setAttribute("aria-pressed", String(x === filter)));
      let total = 0;
      for (const card of cards) {
        card.hidden = filter.dataset.group !== "all" && filter.dataset.group !== card.dataset.group;
        if (!card.hidden) total++;
      }
      count.textContent = total + " chapters";
    });
  }
  const viewButtons = [...document.querySelectorAll(".views button")];
  for (const button of viewButtons) {
    button.addEventListener("click", () => {
      document.querySelector(".cards").classList.toggle("list", button.dataset.view === "list");
      viewButtons.forEach(x => x.setAttribute("aria-pressed", String(x === button)));
    });
  }
  const dialog = document.querySelector("#search-dialog");
  const field = document.querySelector("#search-field");
  const hits = document.querySelector(".hits");
  const status = document.querySelector(".search-status");
  const clean = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let records;
  function search() {
    hits.replaceChildren();
    const words = [...new Set(clean(field.value).match(/[\p{L}\p{N}]+/gu) || [])];
    if (!words.length) {
      status.textContent = "Search by economist, concept, place, or phrase.";
      return;
    }
    records ||= (window.readerIndex || []).map(item => ({
      item, head: clean([item.label, item.title, item.heading].join(" ")), body: clean(item.body)
    }));
    const phrase = words.join(" ");
    const matches = [];
    for (const {item, head, body} of records) {
      if (!words.every(w => head.includes(w) || body.includes(w))) continue;
      let score = words.reduce((s,w) => s + (head.includes(w) ? 4 : 0), 0);
      if (head.includes(phrase)) score += 5;
      if (body.includes(phrase)) score += 3;
      if (!item.heading && head.includes(phrase)) score += 2;
      matches.push({item,score,body});
    }
    matches.sort((a,b) => b.score - a.score);
    const shown = matches.slice(0,24);
    status.textContent = !matches.length ? "No matches. Try a surname or a shorter phrase." :
      (matches.length > shown.length ? "Showing " + shown.length + " of " : "") +
      matches.length + (matches.length === 1 ? " matching section" : " matching sections");
    for (const {item,body} of shown) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.href;
      const where = document.createElement("span");
      where.className = "hit-place";
      where.textContent = item.label + " · " + (item.heading || item.title);
      const excerpt = document.createElement("span");
      excerpt.className = "hit-text";
      let index = body.indexOf(phrase);
      if (index < 0) index = words.map(w => body.indexOf(w)).filter(i => i >= 0).sort((a,b) => a-b)[0] || 0;
      let start = Math.max(0,index - 52);
      if (start) start = Math.max(0, item.body.lastIndexOf(" ", start));
      excerpt.textContent = (start ? "…" : "") + item.body.slice(start,start+165).trim() +
        (item.body.length > start+165 ? "…" : "");
      a.append(where,excerpt);li.append(a);hits.append(li);
    }
  }
  const open = () => { if (!dialog.open) dialog.showModal(); field.focus(); field.select(); search(); };
  document.querySelector(".search-open").addEventListener("click",open);
  dialog.querySelector(".close-button").addEventListener("click",() => dialog.close());
  dialog.addEventListener("click",event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
  });
  hits.addEventListener("click",event => { if (event.target.closest("a")) dialog.close(); });
  field.addEventListener("input",search);
  dialog.addEventListener("keydown",event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  field.addEventListener("keydown",event => {
    if (event.key === "ArrowDown" && hits.firstChild) { event.preventDefault(); hits.querySelector("a").focus(); }
  });
  document.addEventListener("keydown",event => {
    if ((event.key === "/" && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest("input,textarea,[contenteditable]")) ||
        (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey))) {
      event.preventDefault();open();
    }
  });
})();
