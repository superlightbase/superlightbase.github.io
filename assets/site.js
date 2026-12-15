const q = (s, el = document) => el.querySelector(s);
const all = (s, el = document) => [...el.querySelectorAll(s)];
const menu = q(".menu"),
  nav = q(".navrow");
function toggle(on) {
  menu.setAttribute("aria-expanded", String(on));
  nav.classList.toggle("open", on);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
all(".langs a").forEach(
  (a) =>
    (a.onclick = () => {
      a.hash = location.hash;
    }),
);
all(".term").forEach((box) => {
  const tabs = all("[data-panel]", box);
  tabs.forEach(
    (b) =>
      (b.onclick = () => {
        tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
        all("pre", box).forEach((p) => (p.hidden = p.id !== b.dataset.panel));
      }),
  );
  const btn = q(".copy", box),
    label = q("span", btn),
    initial = label.textContent;
  let timer;
  btn.onclick = async () => {
    const pre = q("pre:not([hidden])", box);
    try {
      await navigator.clipboard.writeText(pre.textContent);
      label.textContent =
        document.documentElement.lang === "id" ? "Tersalin" : "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Ctrl/Cmd+C";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (label.textContent = initial), 2000);
  };
});
const filter = q("aside input");
if (filter) {
  const links = all("aside a"),
    sections = all(".doc section");
  filter.oninput = () => {
    const val = filter.value.toLowerCase().trim();
    links.forEach(
      (a, i) =>
        (a.hidden = !sections[i].textContent.toLowerCase().includes(val)),
    );
    q("#empty").hidden = links.some((a) => !a.hidden);
  };
  function current() {
    const idx = sections.reduce(
      (k, s, i) => (s.getBoundingClientRect().top < 145 ? i : k),
      0,
    );
    links.forEach((a, i) => {
      a.classList.toggle("active", idx === i);
      if (i === idx) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", current, { passive: true });
  current();
}
