"use strict";

/* =====================================================
   PORTFOLIO ENGINE
   All content comes from data.js.
   Routine updates do not require editing this file.
   ===================================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) =>
  document.querySelectorAll(selector);

/* =====================================================
   HELPER FUNCTIONS
   ===================================================== */

function createElement(tag, className, text) {

  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined && text !== null) {
    element.textContent = text;
  }

  return element;
}

function formatDate(dateString) {

  if (!dateString) return "";

  const date = new Date(dateString + "T00:00:00");

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function createTagList(items) {

  const list = createElement("div", "tag-list");

  items.forEach((item) => {

    const tag = createElement("span", "tag", item);

    list.appendChild(tag);

  });

  return list;
}

function createLink(label, url, className, external = false) {

  const link = createElement("a", className, label);

  link.href = url;

  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  return link;
}

/* =====================================================
   PERSONAL INFORMATION
   ===================================================== */

function renderPersonal() {

  const personal = portfolioData.personal;

  $("#brand").textContent = personal.name;

  $("#hero-name").textContent = personal.name;

  $("#hero-tagline").textContent = personal.tagline;

  const photo = $("#profile-photo");

  photo.src = personal.profileImage;
  photo.alt = personal.name + " profile photo";

  document.title = personal.name + " | Student Portfolio";

  const description = document.querySelector(
    'meta[name="description"]'
  );

  if (description) {

    description.content =
      personal.name + " — " +
      personal.course + ", " +
      personal.specialization +
      " specialization. Student portfolio.";

  }

  $("#footer-text").textContent =
    "© " + new Date().getFullYear() +
    " " + personal.name + " | Student Portfolio";

}

/* =====================================================
   ABOUT
   ===================================================== */

function renderAbout() {

  const personal = portfolioData.personal;
  const container = $("#about-content");

  container.replaceChildren();

  const paragraphs = personal.introduction
    .split(/\n\s*\n/)
    .filter(Boolean);

  paragraphs.forEach((paragraph) => {

    const p = createElement("p", "", paragraph.trim());

    container.appendChild(p);

  });

  const goal = createElement("div", "career-goal");

  goal.appendChild(
    createElement("h3", "", "Career Goal")
  );

  goal.appendChild(
    createElement("p", "", personal.careerGoal)
  );

  container.appendChild(goal);

}

/* =====================================================
   EDUCATION
   ===================================================== */

function renderEducation() {

  const personal = portfolioData.personal;
  const container = $("#education-content");

  const card = createElement(
    "article",
    "panel education-card"
  );

  card.appendChild(
    createElement("h3", "", personal.course)
  );

  card.appendChild(
    createElement("p", "issuer", personal.college)
  );

  card.appendChild(
    createTagList([
      personal.specialization + " Specialization",
      personal.year,
      "Batch " + personal.batch
    ])
  );

  container.replaceChildren(card);

}

/* =====================================================
   SKILLS
   ===================================================== */

function renderSkills() {

  const grid = $("#skills-grid");

  grid.replaceChildren();

  portfolioData.skills.forEach((skillGroup) => {

    const card = createElement(
      "article",
      "card skill-card"
    );

    card.appendChild(
      createElement("h3", "", skillGroup.group)
    );

    card.appendChild(
      createTagList(skillGroup.items)
    );

    grid.appendChild(card);

  });

}

/* =====================================================
   CERTIFICATES
   ===================================================== */

let activeCategory = "All";

let lastFocusedElement = null;

function getSortedCertificates() {

  return [...portfolioData.certificates].sort((a, b) => {

    return b.date.localeCompare(a.date);

  });

}

function renderFilters() {

  const filterContainer = $("#certificate-filters");

  const categories = [
    "All",
    "Data Science",
    "Python",
    "IoT",
    "Cloud and AI",
    "Hackathon"
  ];

  // Automatically include any new categories.

  portfolioData.certificates.forEach((certificate) => {

    if (!categories.includes(certificate.category)) {
      categories.push(certificate.category);
    }

  });

  filterContainer.replaceChildren();

  categories.forEach((category) => {

    const button = createElement(
      "button",
      "filter-button",
      category
    );

    button.type = "button";

    const isActive = category === activeCategory;

    button.classList.toggle("active", isActive);

    button.setAttribute(
      "aria-pressed",
      String(isActive)
    );

    button.addEventListener("click", () => {

      activeCategory = category;

      renderFilters();
      renderCertificates();

      // Keep keyboard focus on the selected filter.

      const buttons = [
        ...filterContainer.querySelectorAll("button")
      ];

      const selected = buttons.find(
        (item) => item.textContent === category
      );

      if (selected) selected.focus();

    });

    filterContainer.appendChild(button);

  });

}

function renderCertificates() {

  const grid = $("#certificate-grid");

  const certificates = getSortedCertificates();

  const filtered = certificates.filter((certificate) => {

    return activeCategory === "All" ||
      certificate.category === activeCategory;

  });

  grid.replaceChildren();

  $("#certificate-count").textContent =
    "Showing " + filtered.length +
    " of " + certificates.length + " certificates";

  if (filtered.length === 0) {

    grid.appendChild(
      createElement(
        "p",
        "muted",
        "No certificates in this category yet."
      )
    );

    return;

  }

  filtered.forEach((certificate) => {

    const card = createElement(
      "article",
      "card certificate-card"
    );

    const openButton = createElement(
      "button",
      "certificate-open"
    );

    openButton.type = "button";

    openButton.setAttribute(
      "aria-label",
      "View certificate: " + certificate.title
    );

    const image = createElement(
      "img",
      "certificate-thumbnail"
    );

    image.src = certificate.image;
    image.alt = certificate.title + " certificate";

    image.loading = "lazy";
    image.decoding = "async";

    image.width = 640;
    image.height = 400;

    const body = createElement(
      "div",
      "certificate-body"
    );

    body.appendChild(
      createElement("span", "tag", certificate.category)
    );

    body.appendChild(
      createElement("h3", "", certificate.title)
    );

    body.appendChild(
      createElement("p", "issuer", certificate.issuer)
    );

    const date = createElement(
      "time",
      "certificate-date",
      formatDate(certificate.date)
    );

    date.dateTime = certificate.date;

    body.appendChild(date);

    if (certificate.description) {

      body.appendChild(
        createElement(
          "p",
          "certificate-description",
          certificate.description
        )
      );

    }

    openButton.appendChild(image);
    openButton.appendChild(body);

    openButton.addEventListener("click", () => {

      openCertificate(certificate, openButton);

    });

    card.appendChild(openButton);

    if (certificate.verifyUrl) {

      const actions = createElement(
        "div",
        "certificate-actions"
      );

      actions.appendChild(
        createLink(
          "Verify",
          certificate.verifyUrl,
          "button button-outline",
          true
        )
      );

      card.appendChild(actions);

    }

    grid.appendChild(card);

  });

}

/* =====================================================
   CERTIFICATE LIGHTBOX
   ===================================================== */

function openCertificate(certificate, trigger) {

  const dialog = $("#certificate-dialog");

  lastFocusedElement = trigger;

  $("#lightbox-title").textContent = certificate.title;

  const image = $("#lightbox-image");

  image.src = certificate.image;
  image.alt = certificate.title + " full certificate";

  const details = $("#lightbox-details");

  details.replaceChildren();

  details.appendChild(
    createElement("p", "issuer", certificate.issuer)
  );

  details.appendChild(
    createElement(
      "p",
      "certificate-date",
      formatDate(certificate.date)
    )
  );

  if (certificate.description) {

    details.appendChild(
      createElement("p", "", certificate.description)
    );

  }

  if (certificate.verifyUrl) {

    details.appendChild(
      createLink(
        "Verify Certificate",
        certificate.verifyUrl,
        "button button-primary",
        true
      )
    );

  }

  dialog.showModal();

  document.body.classList.add("modal-open");

  $("#close-lightbox").focus();

}

function setupLightbox() {

  const dialog = $("#certificate-dialog");

  $("#close-lightbox").addEventListener("click", () => {

    dialog.close();

  });

  // Close when clicking the backdrop.

  dialog.addEventListener("click", (event) => {

    if (event.target === dialog) {
      dialog.close();
    }

  });

  // The native dialog also supports Escape.

  dialog.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

    $("#lightbox-image").removeAttribute("src");

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }

  });

}

/* =====================================================
   PROJECTS
   ===================================================== */

function renderProjects() {

  const grid = $("#project-grid");

  grid.replaceChildren();

  if (portfolioData.projects.length === 0) {

    const empty = createElement(
      "div",
      "empty-state"
    );

    empty.appendChild(
      createElement("h3", "", "Projects coming soon")
    );

    empty.appendChild(
      createElement(
        "p",
        "",
        "Projects will appear here as I continue learning and building."
      )
    );

    grid.appendChild(empty);

    return;

  }

  portfolioData.projects.forEach((project) => {

    const card = createElement(
      "article",
      "card project-card"
    );

    card.appendChild(
      createElement("h3", "", project.title)
    );

    card.appendChild(
      createElement("p", "", project.description)
    );

    if (project.tools && project.tools.length) {

      card.appendChild(
        createTagList(project.tools)
      );

    }

    if (project.github) {

      card.appendChild(
        createLink(
          "View on GitHub",
          project.github,
          "button button-outline",
          true
        )
      );

    }

    grid.appendChild(card);

  });

}

/* =====================================================
   ACHIEVEMENTS
   ===================================================== */

function renderAchievements() {

  const section = $("#achievements");
  const grid = $("#achievement-grid");

  grid.replaceChildren();

  if (portfolioData.achievements.length === 0) {

    section.hidden = true;
    return;

  }

  section.hidden = false;

  portfolioData.achievements.forEach((achievement) => {

    const card = createElement(
      "article",
      "card project-card"
    );

    card.appendChild(
      createElement("h3", "", achievement.title)
    );

    card.appendChild(
      createElement("p", "", achievement.description)
    );

    if (achievement.date) {

      card.appendChild(
        createElement(
          "p",
          "certificate-date",
          formatDate(achievement.date)
        )
      );

    }

    grid.appendChild(card);

  });

}

/* =====================================================
   CONTACT
   ===================================================== */

function renderContact() {

  const contact = portfolioData.contact;
  const container = $("#contact-links");

  container.replaceChildren();

  if (contact.email) {

    container.appendChild(
      createLink(
        "Email Me",
        "mailto:" + contact.email,
        "button button-primary"
      )
    );

  }

  if (contact.linkedin) {

    container.appendChild(
      createLink(
        "LinkedIn",
        contact.linkedin,
        "button button-outline",
        true
      )
    );

  }

  if (contact.github) {

    container.appendChild(
      createLink(
        "GitHub",
        contact.github,
        "button button-outline",
        true
      )
    );

  }

}

/* =====================================================
   LIGHT AND DARK MODE
   ===================================================== */

function setupTheme() {

  const button = $("#theme-toggle");

  const systemDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  let savedTheme = null;

  try {

    savedTheme = localStorage.getItem("portfolio-theme");

  } catch (error) {

    // Website still works if storage is unavailable.

  }

  function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    const isDark = theme === "dark";

    button.textContent = isDark ? "☀" : "☾";

    button.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    button.title =
      isDark ? "Switch to light mode" : "Switch to dark mode";

  }

  const initialTheme =
    savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : systemDark.matches ? "dark" : "light";

  applyTheme(initialTheme);

  button.addEventListener("click", () => {

    const current =
      document.documentElement.dataset.theme;

    const next = current === "dark" ? "light" : "dark";

    applyTheme(next);

    savedTheme = next;

    try {

      localStorage.setItem("portfolio-theme", next);

    } catch (error) {

      // Theme remains active for this page session.

    }

  });

  systemDark.addEventListener("change", (event) => {

    if (!savedTheme) {
      applyTheme(event.matches ? "dark" : "light");
    }

  });

}

/* =====================================================
   MOBILE NAVIGATION
   ===================================================== */

function setupMobileMenu() {

  const toggle = $("#menu-toggle");
  const links = $("#nav-links");

  function closeMenu() {

    links.classList.remove("open");

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");

  }

  toggle.addEventListener("click", () => {

    const isOpen = links.classList.toggle("open");

    toggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

  });

  links.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", closeMenu);

  });

  $("#brand").addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  document.addEventListener("click", (event) => {

    if (!event.target.closest(".navbar")) {
      closeMenu();
    }

  });

  window.matchMedia("(min-width: 1000px)")
    .addEventListener("change", closeMenu);

}

/* =====================================================
   ACTIVE SECTION HIGHLIGHT
   ===================================================== */

function setupActiveNavigation() {

  const links = [...$$(".nav-links a")];

  const sections = links
    .map((link) => {
      return document.querySelector(
        link.getAttribute("href")
      );
    })
    .filter(Boolean);

  function updateActive() {

    const offset = $(".site-header").offsetHeight + 40;

    let current = sections[0];

    sections.forEach((section) => {

      if (section.getBoundingClientRect().top <= offset) {
        current = section;
      }

    });

    // Highlight Contact when the bottom is reached.

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5
    ) {
      current = sections[sections.length - 1];
    }

    links.forEach((link) => {

      const active =
        link.getAttribute("href") === "#" + current.id;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  let ticking = false;

  window.addEventListener("scroll", () => {

    if (!ticking) {

      requestAnimationFrame(() => {

        updateActive();
        ticking = false;

      });

      ticking = true;

    }

  }, { passive: true });

  window.addEventListener("resize", updateActive);

  updateActive();

}

/* =====================================================
   SCROLL ANIMATIONS
   ===================================================== */

function setupScrollAnimations() {

  if (!("IntersectionObserver" in window)) {
    return;
  }

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const elements = $$(
    ".section-heading, .about-panel, .education-card, " +
    ".skill-card, .project-card, .empty-state"
  );

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.08
  });

  elements.forEach((element) => {

    element.classList.add("reveal");
    observer.observe(element);

  });

}

/* =====================================================
   INITIALIZE WEBSITE
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  setupTheme();

  renderPersonal();
  renderAbout();
  renderEducation();
  renderSkills();

  renderFilters();
  renderCertificates();

  renderProjects();
  renderAchievements();
  renderContact();

  setupLightbox();
  setupMobileMenu();
  setupActiveNavigation();
  setupScrollAnimations();

});