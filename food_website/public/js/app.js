// ==================== SHARED DATA ====================
const TIME_SLOTS = [
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
  "10:00 PM"
];

const STORAGE_KEYS = {
  reservations: "sh_reservations_v1"
};

// ==================== HELPERS ====================
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadReservations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.reservations) || "[]");
  } catch (_) {
    return [];
  }
}

function saveReservations(list) {
  localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(list));
}

// Featured dishes on the home page are rendered directly in views/index.pug

// ==================== 2. MENU PAGE ====================
// Menu items are rendered directly in views/menu.pug; app.js only filters the rendered DOM.
function initMenuPage() {
  const container = document.getElementById("menu-courses-container");
  if (!container) return;

  let selectedCourse = "All";
  const dietSelect = document.getElementById("diet-filter");
  const searchInput = document.getElementById("menu-search");
  const courseButtons = document.querySelectorAll("#course-filter-buttons button");
  const sections = container.querySelectorAll(".menu-course-section");
  const emptyState = document.getElementById("menu-empty-state");

  function filterMenu() {
    const diet = dietSelect.value;
    const query = searchInput.value.trim().toLowerCase();
    let totalVisible = 0;

    sections.forEach((section) => {
      const sectionCourse = section.dataset.course;
      const matchSectionCourse = selectedCourse === "All" || sectionCourse === selectedCourse;
      const cards = section.querySelectorAll(".menu-item-card");
      let visibleInSection = 0;

      cards.forEach((card) => {
        const matchDiet = diet === "All" || card.dataset.diet === diet;
        const matchQuery =
          !query ||
          (card.dataset.name || "").includes(query) ||
          (card.dataset.description || "").includes(query);
        const isVisible = matchSectionCourse && matchDiet && matchQuery;

        card.classList.toggle("d-none", !isVisible);
        if (isVisible) visibleInSection += 1;
      });

      const countEl = section.querySelector(".course-item-count");
      if (countEl) {
        countEl.textContent = `${visibleInSection} item${visibleInSection > 1 ? "s" : ""}`;
      }
      section.classList.toggle("d-none", visibleInSection === 0);
      totalVisible += visibleInSection;
    });

    if (emptyState) {
      emptyState.classList.toggle("d-none", totalVisible > 0);
    }
  }

  courseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCourse = btn.dataset.course;
      courseButtons.forEach((b) => b.classList.toggle("active", b === btn));
      filterMenu();
    });
  });

  dietSelect.addEventListener("change", filterMenu);
  searchInput.addEventListener("input", filterMenu);
  filterMenu();
}

// ==================== 3. BOOK TABLE PAGE ====================
function initBookTablePage() {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  const dateInput = document.getElementById("res-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  dateInput.value = today;

  const slotGroup = document.getElementById("time-slot-group");
  const slotHidden = document.getElementById("res-slot");
  const slotHelper = document.getElementById("slot-helper");

  slotGroup.innerHTML = TIME_SLOTS.map(
    (slot) => `
      <button type="button" class="btn btn-sm btn-outline-secondary slot-btn" data-slot="${slot}">
        ${slot}
      </button>
    `
  ).join("");

  slotGroup.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      slotGroup.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      slotHidden.value = btn.dataset.slot;
      slotHelper.textContent = `Selected slot: ${btn.dataset.slot}`;
    });
  });

  function renderRecentReservations() {
    const container = document.getElementById("recent-reservations-list");
    const list = loadReservations();

    if (list.length === 0) {
      container.innerHTML = "No reservations booked yet in this browser.";
      return;
    }

    container.innerHTML = list
      .slice(0, 4)
      .map(
        (r) => `
        <div class="border rounded-3 p-2 mb-2 bg-light text-dark">
          <div class="d-flex justify-content-between fw-semibold">
            <span>${escapeHTML(r.name)} (${escapeHTML(r.guests)} guests)</span>
            <span class="text-danger">${escapeHTML(r.code)}</span>
          </div>
          <div class="text-secondary">${escapeHTML(r.date)} • ${escapeHTML(r.slot)}</div>
        </div>
      `
      )
      .join("");
  }

  renderRecentReservations();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = document.getElementById("reservation-alert");

    const name = document.getElementById("res-name").value.trim();
    const phone = document.getElementById("res-phone").value.trim();
    const date = dateInput.value;
    const guests = document.getElementById("res-guests").value;
    const slot = slotHidden.value;
    const notes = document.getElementById("res-notes").value.trim();

    if (!name || !phone || !date || !guests || !slot) {
      alertBox.className = "alert alert-danger mt-4";
      alertBox.textContent = "Please fill in your name, phone, date, party size, and select a time slot.";
      return;
    }

    const booking = {
      code: "SH-" + Math.floor(1000 + Math.random() * 9000),
      name,
      phone,
      date,
      guests,
      slot,
      notes
    };

    const existing = loadReservations();
    existing.unshift(booking);
    saveReservations(existing);

    alertBox.className = "alert alert-success mt-4";
    alertBox.innerHTML = `
      <strong>Booking Confirmed (${escapeHTML(booking.code)})!</strong>
      Table for <strong>${escapeHTML(guests)}</strong> reserved for <strong>${escapeHTML(name)}</strong>
      on <strong>${escapeHTML(date)}</strong> at <strong>${escapeHTML(slot)}</strong>.
    `;

    form.reset();
    dateInput.min = today;
    dateInput.value = today;
    slotHidden.value = "";
    slotHelper.textContent = "Click a time slot above to select.";
    slotGroup.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));

    renderRecentReservations();
  });
}

// ==================== 4. GALLERY PAGE ====================
// Gallery items are rendered directly in views/gallery.pug; app.js handles filtering and the lightbox modal.
function initGalleryPage() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  let selectedGalleryCat = "All";
  let galleryModalInstance = null;
  const filterButtons = document.querySelectorAll("#gallery-filter-buttons button");
  const cards = grid.querySelectorAll(".gallery-card");

  function filterGallery() {
    cards.forEach((card) => {
      const match = selectedGalleryCat === "All" || card.dataset.category === selectedGalleryCat;
      card.classList.toggle("d-none", !match);
    });
  }

  grid.querySelectorAll(".gallery-img").forEach((img) => {
    img.addEventListener("click", () => {
      const title = img.dataset.title || img.alt || "";
      const caption = img.dataset.caption || "";
      document.getElementById("galleryModalTitle").textContent = title;
      document.getElementById("galleryModalImg").src = img.src;
      document.getElementById("galleryModalImg").alt = title;
      document.getElementById("galleryModalCaption").textContent = caption;
      if (!galleryModalInstance) {
        galleryModalInstance = new bootstrap.Modal(document.getElementById("galleryModal"));
      }
      galleryModalInstance.show();
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedGalleryCat = btn.dataset.gallery;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      filterGallery();
    });
  });

  filterGallery();
}

// ==================== 5. TESTIMONIALS PAGE ====================
// Initial testimonials are rendered directly in views/testimonials.pug; app.js handles new form submissions.
function initTestimonialsPage() {
  const listContainer = document.getElementById("testimonials-list");
  const form = document.getElementById("testimonial-form");
  if (!listContainer || !form) return;

  function renderStars(count) {
    const n = Math.max(1, Math.min(5, Number(count) || 5));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = document.getElementById("testimonial-alert");

    const name = document.getElementById("rev-name").value.trim();
    const role = document.getElementById("rev-role").value.trim() || "Guest";
    const rating = Number(document.getElementById("rev-rating").value);
    const comment = document.getElementById("rev-comment").value.trim();

    if (!name || !comment) {
      alertBox.className = "alert alert-danger mt-3 py-2 small";
      alertBox.textContent = "Please enter your name and review.";
      return;
    }

    const nowLabel = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });
    const cardHTML = `
      <div class="col-md-6">
        <div class="surface-card p-4 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="star-rating fs-6">${renderStars(rating)}</span>
              <span class="text-secondary small">${escapeHTML(nowLabel)}</span>
            </div>
            <p class="mb-3">"${escapeHTML(comment)}"</p>
          </div>
          <div class="border-top pt-2">
            <div class="fw-bold small">${escapeHTML(name)}</div>
            <div class="text-secondary" style="font-size: 0.8rem;">${escapeHTML(role || "Verified Guest")}</div>
          </div>
        </div>
      </div>
    `;
    listContainer.insertAdjacentHTML("afterbegin", cardHTML);

    alertBox.className = "alert alert-success mt-3 py-2 small";
    alertBox.textContent = "Thank you! Your testimonial has been published.";
    form.reset();
  });
}

// ==================== 6. CONTACT PAGE ====================
function initContactPage() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    const alertBox = document.getElementById("contact-alert");

    const name = document.getElementById("cnt-name").value.trim();
    const email = document.getElementById("cnt-email").value.trim();
    const subject = document.getElementById("cnt-subject").value.trim();
    const message = document.getElementById("cnt-message").value.trim();

    if (!name || !email || !subject || !message) {
      e.preventDefault();
      alertBox.className = "alert alert-danger mt-4";
      alertBox.textContent = "Please complete all required fields before sending.";
    }
  });
}

// ==================== BOOTSTRAP INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const page = document.body.dataset.page;
  if (page === "menu") initMenuPage();
  if (page === "book-table") initBookTablePage();
  if (page === "gallery") initGalleryPage();
  if (page === "testimonials") initTestimonialsPage();
  if (page === "contact") initContactPage();
});
