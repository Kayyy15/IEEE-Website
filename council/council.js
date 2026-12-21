// --- Slideshow State ---
let slideIndex = 1;
let slideTimer = null;

function getInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "IE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function createAvatarPlaceholder(name) {
  const placeholder = document.createElement("div");
  placeholder.className = "badge-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute("aria-label", `${name} — Photo pending`);

  const initials = document.createElement("span");
  initials.className = "placeholder-initials";
  initials.textContent = getInitials(name);

  const status = document.createElement("span");
  status.className = "placeholder-status";
  status.textContent = "Photo Pending";

  placeholder.appendChild(initials);
  placeholder.appendChild(status);
  return placeholder;
}

function createMemberCard(member) {
  const card = document.createElement("div");
  const hasLinkedIn = Boolean(member.linkedin && member.linkedin.trim() && member.linkedin.trim() !== "#");
  card.className = hasLinkedIn ? "cyber-badge has-link" : "cyber-badge";

  const imgBox = document.createElement("div");
  imgBox.className = "badge-img";

  if (member.photo) {
    const img = document.createElement("img");
    img.src = member.photo;
    img.alt = member.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.replaceWith(createAvatarPlaceholder(member.name));
    });
    imgBox.appendChild(img);
  } else {
    imgBox.appendChild(createAvatarPlaceholder(member.name));
  }

  if (hasLinkedIn) {
    const overlay = document.createElement("div");
    overlay.className = "badge-overlay";

    const link = document.createElement("a");
    link.href = member.linkedin;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "social-btn";
    link.setAttribute("aria-label", `${member.name} on LinkedIn`);

    const icon = document.createElement("i");
    icon.className = "fab fa-linkedin-in";
    icon.setAttribute("aria-hidden", "true");

    link.appendChild(icon);
    overlay.appendChild(link);
    imgBox.appendChild(overlay);
  }

  const info = document.createElement("div");
  info.className = "badge-info";

  const nameEl = document.createElement("h3");
  nameEl.textContent = member.name;
  info.appendChild(nameEl);

  if (member.designation && member.designation.trim()) {
    const roleEl = document.createElement("span");
    roleEl.className = "role";
    roleEl.textContent = member.designation;
    info.appendChild(roleEl);
  }

  card.appendChild(imgBox);
  card.appendChild(info);
  return card;
}

function renderEdition2026() {
  const container = document.getElementById("team2026");
  const edition = window.COUNCIL_EDITIONS?.["2026"];
  if (!container || !edition || !Array.isArray(edition.teams)) return;

  container.textContent = "";

  edition.teams.forEach((team) => {
    const section = document.createElement("section");
    section.className = "team-group";
    section.setAttribute("aria-labelledby", `team-heading-${team.id}`);

    const header = document.createElement("div");
    header.className = "team-group-header";

    const tag = document.createElement("span");
    tag.className = "team-group-tag";
    tag.textContent = team.tag;

    const title = document.createElement("h3");
    title.className = "team-group-title";
    title.id = `team-heading-${team.id}`;
    title.textContent = team.name;

    const line = document.createElement("div");
    line.className = "team-group-line";

    header.appendChild(tag);
    header.appendChild(title);
    header.appendChild(line);

    const grid = document.createElement("div");
    grid.className = "roster-grid active-roster";

    team.members.forEach((member) => {
      grid.appendChild(createMemberCard(member));
    });

    section.appendChild(header);
    section.appendChild(grid);
    container.appendChild(section);
  });
}

function renderSlideshowForEdition(year) {
  const slidesHost = document.getElementById("slideshowSlides");
  const indicatorsHost = document.getElementById("slideIndicators");
  const edition = window.COUNCIL_EDITIONS?.[year];
  if (!slidesHost || !indicatorsHost || !edition) return;

  clearInterval(slideTimer);
  slidesHost.textContent = "";
  indicatorsHost.textContent = "";

  const slides = Array.isArray(edition.slides) ? edition.slides : [];

  if (slides.length === 0) {
    const slide = document.createElement("div");
    slide.className = "mySlides fade";

    const placeholder = document.createElement("div");
    placeholder.className = "slideshow-placeholder";
    placeholder.setAttribute(
      "role",
      "img"
    );
    placeholder.setAttribute(
      "aria-label",
      `${edition.placeholderTitle || "IEEE PCE Council"} group photograph coming soon`
    );

    const tag = document.createElement("span");
    tag.className = "placeholder-tag";
    tag.textContent = `// COUNCIL_ARCHIVE: ${edition.label || year}`;

    const heading = document.createElement("h3");
    heading.textContent = edition.placeholderTitle || "IEEE PCE Council";

    const sub = document.createElement("p");
    sub.textContent = edition.placeholderSubtitle || "Official group photograph will be updated soon";

    placeholder.appendChild(tag);
    placeholder.appendChild(heading);
    placeholder.appendChild(sub);
    slide.appendChild(placeholder);
    slidesHost.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = "slide-line active";
    dot.addEventListener("click", () => currentSlide(1));
    indicatorsHost.appendChild(dot);

    slideIndex = 1;
    showSlides(1);
    return;
  }

  slides.forEach((item, idx) => {
    const slide = document.createElement("div");
    slide.className = "mySlides fade";

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt || `IEEE PCE Council ${edition.label || year} Group Photo ${idx + 1}`;
    slide.appendChild(img);
    slidesHost.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = "slide-line";
    dot.addEventListener("click", () => currentSlide(idx + 1));
    indicatorsHost.appendChild(dot);
  });

  slideIndex = 1;
  showSlides(1);
  if (slides.length > 1) {
    startTimer();
  }
}

// --- Custom Year Toggle Switch Logic ---
function switchTeam(year, btnElement) {
  const buttons = document.querySelectorAll(".toggle-btn");
  buttons.forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-selected", "false");
  });

  if (btnElement) {
    btnElement.classList.add("active");
    btnElement.setAttribute("aria-selected", "true");
  }

  const indexMap = { "2026": 0, "2025": 1, "2024": 2 };
  const track = document.querySelector(".toggle-track");
  if (track) {
    track.style.setProperty("--active-index", String(indexMap[year] ?? 0));
  }

  const panels = {
    "2026": document.getElementById("team2026"),
    "2025": document.getElementById("team2025"),
    "2024": document.getElementById("team2024")
  };

  Object.entries(panels).forEach(([key, panel]) => {
    if (!panel) return;
    panel.classList.toggle("active-roster", key === year);
  });

  renderSlideshowForEdition(year);
}

// --- Modern Slideshow Logic ---
function showSlides(n) {
  const slides = document.getElementsByClassName("mySlides");
  const lines = document.getElementsByClassName("slide-line");

  if (!slides.length) return;

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < lines.length; i++) {
    lines[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  if (lines[slideIndex - 1]) {
    lines[slideIndex - 1].classList.add("active");
  }
}

function plusSlides(n) {
  const slides = document.getElementsByClassName("mySlides");
  clearInterval(slideTimer);
  showSlides((slideIndex += n));
  if (slides.length > 1) {
    startTimer();
  }
}

function currentSlide(n) {
  const slides = document.getElementsByClassName("mySlides");
  clearInterval(slideTimer);
  showSlides((slideIndex = n));
  if (slides.length > 1) {
    startTimer();
  }
}

function startTimer() {
  clearInterval(slideTimer);
  const slides = document.getElementsByClassName("mySlides");
  if (slides.length <= 1) return;

  slideTimer = setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
  }, 4000);
}

function syncLegacyLinkedInOverlays() {
  const badges = document.querySelectorAll("#team2025 .cyber-badge, #team2024 .cyber-badge");
  badges.forEach((badge) => {
    const link = badge.querySelector(".social-btn");
    const overlay = badge.querySelector(".badge-overlay");
    if (!link || !overlay) return;

    const href = link.getAttribute("href");
    if (!href || href === "#" || href.trim() === "") {
      overlay.style.display = "none";
      badge.classList.remove("has-link");
    } else {
      badge.classList.add("has-link");
    }
  });
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  renderEdition2026();
  syncLegacyLinkedInOverlays();

  const defaultBtn = document.querySelector('.toggle-btn[data-year="2026"]');
  switchTeam("2026", defaultBtn);

  const jumbotron = document.querySelector(".jumbotron-container");
  if (jumbotron) {
    jumbotron.addEventListener("mouseenter", () => clearInterval(slideTimer));
    jumbotron.addEventListener("mouseleave", () => startTimer());
  }

  document.querySelectorAll(".prev, .next").forEach((control) => {
    control.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        control.click();
      }
    });
  });
});
