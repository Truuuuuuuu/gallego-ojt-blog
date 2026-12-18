// Theme toggle
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const isDark = () => root.dataset.theme === "dark"; // light unless the visitor picks dark
const labelToggle = () => {
  const label = isDark() ? "Switch to light theme" : "Switch to dark theme";
  toggle.querySelector("span").textContent = label;
  toggle.title = label;
};

// Portrait: follows the theme, but keeps the current photo until the other one is ready
const portrait = document.querySelector(".profile-intro figure");
const readyPortraits = new Set();
const showPortrait = () => {
  const wanted = isDark() ? "dark" : "light";
  if (portrait && readyPortraits.has(wanted)) portrait.dataset.portrait = wanted;
};
if (portrait) {
  portrait.dataset.portrait = isDark() ? "dark" : "light";
  ["light", "dark"].forEach((name) => {
    portrait.querySelector(`.${name}-only`).decode().then(() => {
      readyPortraits.add(name);
      showPortrait();
    }, () => { /* failed to load: keep the current photo */ });
  });
}

toggle.hidden = false;
labelToggle();

toggle.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
    showPortrait();
    labelToggle();
  };
  try { localStorage.setItem("theme", next); } catch { /* storage blocked: theme lasts for this page only */ }

  if (!document.startViewTransition) return apply();
  const box = toggle.getBoundingClientRect();
  root.style.setProperty("--x", `${box.left + box.width / 2}px`);
  root.style.setProperty("--y", `${box.top + box.height / 2}px`);
  document.startViewTransition(apply);
});

// Photo skeletons: a shimmer fills each photo's space until it loads or fails
document.querySelectorAll("main img").forEach((img) => {
  if (img.complete) return;
  const done = () => img.classList.remove("is-loading");
  img.classList.add("is-loading");
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
});

// Mark the week being read in the sticky strip
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    const link = document.querySelector(`.strip a[href="#${target.id}"]`);
    if (isIntersecting) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-30% 0px -69% 0px" });
document.querySelectorAll(".week").forEach((week) => observer.observe(week));

// Photo carousels: arrow buttons for weeks whose photos run past the edge
document.querySelectorAll(".week-photos").forEach((row) => {
  const photos = [...row.querySelectorAll("img")];
  if (photos.length < 2) return;
  const week = row.closest(".week").id.replace("week-", "week ");
  row.tabIndex = 0;
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", `Photos of ${week}`);

  const controls = document.createElement("div");
  controls.className = "photo-controls";
  const button = (label, path) => `<button type="button" aria-label="${label} of ${week}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>`;
  controls.innerHTML = `<p>${photos.length} photos</p>${button("Previous photos", "M20 12H4M11 5l-7 7 7 7")}${button("Next photos", "M4 12h16M13 5l7 7-7 7")}`;
  row.after(controls);
  const [previous, next] = controls.querySelectorAll("button");

  const update = () => {
    const end = row.scrollWidth - row.clientWidth;
    controls.hidden = end < 2;
    previous.setAttribute("aria-disabled", row.scrollLeft < 2);
    next.setAttribute("aria-disabled", row.scrollLeft > end - 2);
  };
  previous.addEventListener("click", () => {
    const photo = photos.findLast((img) => img.offsetLeft < row.scrollLeft - 2);
    if (photo) row.scrollTo({ left: photo.offsetLeft });
  });
  next.addEventListener("click", () => {
    const photo = photos.find((img) => img.offsetLeft > row.scrollLeft + 2);
    if (photo) row.scrollTo({ left: photo.offsetLeft });
  });
  row.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(row);
  update();
});
