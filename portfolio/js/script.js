// Scroll progress bar
const bar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  bar.style.width = scrolled + "%";
});

// Time-based greeting
const hr = new Date().getHours();
const greetEl = document.getElementById("greeting");
greetEl.textContent =
  hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";

// Carousel logic
const carouselState = {
  p1: 0,
  p2: 0,
  p3: 0,
  p4: 0,
  exp1: 0,
  ach1: 0,
  ach2: 0,
  ach3: 0,
  ach4: 0,
};
const slidesPerProject = 3;

function renderCarousel(id) {
  const wrap = document.querySelector(`.project-image[data-carousel="${id}"]`);
  if (!wrap) return;
  const track = wrap.querySelector(".carousel-track");
  const dots = wrap.querySelectorAll(".carousel-dot");
  const idx = carouselState[id];
  track.style.transform = `translateX(-${idx * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === idx));
}
function getSlideCount(id) {
  const wrap = document.querySelector(`.project-image[data-carousel="${id}"]`);
  return wrap.querySelectorAll(".carousel-slide").length;
}
function changeSlide(id, dir) {
  const total = getSlideCount(id);
  carouselState[id] = (carouselState[id] + dir + total) % total;
  renderCarousel(id);
}
function goToSlide(id, idx) {
  carouselState[id] = idx;
  renderCarousel(id);
}

// Project detail toggle + Now Playing bar sync
const defaultTrackName = "Anagha Nikam - B.Tech IT Undergraduate | Portfolio";
const defaultTrackArtist = "Currently building · Open to opportunities";
let openPanelId = null;

function openProject(id, name, repoUrl) {
  document
    .querySelectorAll(".detail-panel")
    .forEach((p) => p.classList.remove("open"));
  const panel = document.getElementById(id);
  panel.classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
  openPanelId = id;
  carouselState[id] = 0;
  renderCarousel(id);

  // Update Now Playing bar
  document.getElementById("playerTrackName").textContent = name;
  document.getElementById("playerTrackArtist").textContent = "Viewing project";
  const ghLink = document.getElementById("playerProjectGithub");
  ghLink.href = repoUrl;
  ghLink.classList.add("show");
}

function openModal(id, name, subtext) {
  document
    .querySelectorAll(".detail-panel")
    .forEach((p) => p.classList.remove("open"));
  const panel = document.getElementById(id);
  panel.classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
  openPanelId = id;
  carouselState[id] = 0;
  renderCarousel(id);

  document.getElementById("playerTrackName").textContent = name;
  document.getElementById("playerTrackArtist").textContent = subtext;
  document.getElementById("playerProjectGithub").classList.remove("show");
}

function closeProject(id) {
  if (!id) return;
  document.getElementById(id).classList.remove("open");
  document.getElementById("modalOverlay").classList.remove("open");
  if (openPanelId === id) {
    openPanelId = null;
    document.getElementById("playerTrackName").textContent = defaultTrackName;
    document.getElementById("playerTrackArtist").textContent =
      defaultTrackArtist;
    document.getElementById("playerProjectGithub").classList.remove("show");
  }
}
document.addEventListener("keydown", (e) => {
  if (!openPanelId) return;
  if (e.key === "Escape") closeProject(openPanelId);
  if (e.key === "ArrowLeft") changeSlide(openPanelId, -1);
  if (e.key === "ArrowRight") changeSlide(openPanelId, 1);
});

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = null; // no persistent storage available in this environment
themeToggle?.addEventListener("click", () => {
  const isLight = root.getAttribute("data-theme") === "light";
  root.setAttribute("data-theme", isLight ? "dark" : "light");
});

// Contact form -> mailto
const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cf-name").value;
  const email = document.getElementById("cf-email").value;
  const message = document.getElementById("cf-message").value;
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:anagha.nikam@cumminscollege.in?subject=${subject}&body=${body}`;
});

// Active nav highlight on scroll
const sections = [
  "home",
  "projects",
  "achievements",
  "skills",
  "experience",
  "contact",
].map((id) => document.getElementById(id));
const navItems = document.querySelectorAll(".nav-item");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((sec) => {
    if (sec && window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  navItems.forEach((item) => {
    item.classList.toggle(
      "active",
      item.getAttribute("href") === "#" + current,
    );
  });
});

// Mobile sidebar toggle
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const scrim = document.getElementById("scrim");
menuBtn?.addEventListener("click", () => {
  sidebar.classList.add("open");
  scrim.classList.add("show");
});
scrim?.addEventListener("click", () => {
  sidebar.classList.remove("open");
  scrim.classList.remove("show");
});
navItems.forEach((item) =>
  item.addEventListener("click", () => {
    sidebar.classList.remove("open");
    scrim.classList.remove("show");
  }),
);
