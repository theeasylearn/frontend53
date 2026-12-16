// ==================== SHARED DATA ====================
const MENU_DATA = [
  {
    id: 1,
    name: "Crispy Paneer Tikka Bites",
    course: "Starters",
    price: 260,
    diet: "Veg",
    badge: "Chef Special",
    description: "Char-grilled cottage cheese cubes marinated in hung curd, saffron, and roasted spices."
  },
  {
    id: 2,
    name: "Truffle Mushroom Bruschetta",
    course: "Starters",
    price: 290,
    diet: "Veg",
    badge: "Popular",
    description: "Toasted sourdough topped with wild mushrooms, garlic confit, herbs, and parmesan."
  },
  {
    id: 3,
    name: "Smoked Garlic Herb Prawns",
    course: "Starters",
    price: 380,
    diet: "Non-Veg",
    badge: "",
    description: "Pan-seared tiger prawns tossed in roasted garlic butter, chili flakes, and lemon zest."
  },
  {
    id: 4,
    name: "Dal Bukhara & Butter Naan",
    course: "Main Course",
    price: 360,
    diet: "Veg",
    badge: "Bestseller",
    description: "Slow-cooked black lentils served with tandoori butter naan and pickled onions."
  },
  {
    id: 5,
    name: "Wood-Fired Burrata Pizza",
    course: "Main Course",
    price: 450,
    diet: "Veg",
    badge: "Fresh",
    description: "San Marzano tomato sauce, fresh basil, olive oil, and creamy whole burrata."
  },
  {
    id: 6,
    name: "Herb-Crusted Chicken Steak",
    course: "Main Course",
    price: 490,
    diet: "Non-Veg",
    badge: "Chef Special",
    description: "Served with rosemary mashed potatoes, sautéed vegetables, and peppercorn jus."
  },
  {
    id: 7,
    name: "Sizzling Chocolate Walnut Brownie",
    course: "Desserts",
    price: 240,
    diet: "Veg",
    badge: "Popular",
    description: "Warm fudge brownie topped with vanilla bean ice cream and hot chocolate sauce."
  },
  {
    id: 8,
    name: "Saffron Rose Pistachio Kulfi",
    course: "Desserts",
    price: 210,
    diet: "Veg",
    badge: "",
    description: "Traditional slow-reduced milk kulfi infused with saffron and roasted pistachios."
  },
  {
    id: 9,
    name: "Smoked Cinnamon Mint Cooler",
    course: "Beverages",
    price: 160,
    diet: "Veg",
    badge: "Refreshing",
    description: "Fresh garden mint, lime juice, spiced cinnamon syrup, and sparkling soda."
  },
  {
    id: 10,
    name: "Single-Origin Cold Brew Tonic",
    course: "Beverages",
    price: 190,
    diet: "Veg",
    badge: "",
    description: "Slow-steeped Arabica cold brew layered over chilled artisanal tonic and orange peel."
  }
];

const GALLERY_DATA = [
  {
    title: "Main Dining Lounge",
    category: "Ambiance",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    caption: "Warm ambient lighting and spacious seating for families and evening gatherings."
  },
  {
    title: "Signature Wood-Fired Pizza",
    category: "Signature Dishes",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    caption: "Hand-stretched dough baked hot with fresh mozzarella and sweet basil."
  },
  {
    title: "Artisanal Dessert Plating",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    caption: "Crafted daily with rich chocolate and seasonal accompaniments."
  },
  {
    title: "Candlelit Celebration Table",
    category: "Ambiance",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    caption: "Ideal for anniversaries, milestones, and intimate dinners."
  },
  {
    title: "Handcrafted Botanical Drinks",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
    caption: "Chilled infusions, citrus blends, and house-made syrups."
  },
  {
    title: "Chef's Seasonal Platter",
    category: "Signature Dishes",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    caption: "Balanced flavors prepared fresh to order."
  }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: "Rohan Mehta",
    role: "Food Enthusiast",
    rating: 5,
    date: "Dec 2026",
    comment: "Dal Bukhara and Truffle Mushroom Bruschetta were highlights of our evening. Quick table booking and attentive service."
  },
  {
    id: 2,
    name: "Priya Shah",
    role: "Family Diner",
    rating: 5,
    date: "Nov 2026",
    comment: "Reserved a table for 6 without any wait. Cozy atmosphere, generous portions, and great desserts."
  },
  {
    id: 3,
    name: "Devang Joshi",
    role: "Regular Guest",
    rating: 4,
    date: "Nov 2026",
    comment: "Consistent quality, clean dining room, and helpful staff. Love the evening time slots."
  }
];

const TIME_SLOTS = [
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
  "10:00 PM"
];

const COURSES_ORDER = ["Starters", "Main Course", "Desserts", "Beverages"];

const STORAGE_KEYS = {
  testimonials: "sh_testimonials_v1",
  reservations: "sh_reservations_v1",
  inquiries: "sh_inquiries_v1"
};

// ==================== HELPERS ====================
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadTestimonials() {
  const saved = localStorage.getItem(STORAGE_KEYS.testimonials);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (_) {
      return [...DEFAULT_TESTIMONIALS];
    }
  }
  localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(DEFAULT_TESTIMONIALS));
  return [...DEFAULT_TESTIMONIALS];
}

function saveTestimonials(list) {
  localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(list));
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

// ==================== 1. HOME PAGE ====================
function initHomePage() {
  const container = document.getElementById("home-featured-menu");
  if (!container) return;

  const featured = MENU_DATA.filter((item) => item.badge).slice(0, 3);
  container.innerHTML = featured
    .map(
      (item) => `
      <div class="col-md-4">
        <div class="surface-card p-4 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <span class="badge bg-light text-dark border">${escapeHTML(item.course)}</span>
              <span class="badge ${item.diet === "Veg" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}">
                ${escapeHTML(item.diet)}
              </span>
            </div>
            <h5 class="fw-bold mb-1">${escapeHTML(item.name)}</h5>
            <p class="text-secondary small mb-3">${escapeHTML(item.description)}</p>
          </div>
          <div class="d-flex justify-content-between align-items-center pt-2 border-top">
            <span class="price-tag">₹${item.price}</span>
            <span class="badge bg-warning text-dark">${escapeHTML(item.badge)}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ==================== 2. MENU PAGE ====================
function initMenuPage() {
  const container = document.getElementById("menu-courses-container");
  if (!container) return;

  let selectedCourse = "All";
  const dietSelect = document.getElementById("diet-filter");
  const searchInput = document.getElementById("menu-search");
  const courseButtons = document.querySelectorAll("#course-filter-buttons button");

  function renderMenu() {
    const diet = dietSelect.value;
    const query = searchInput.value.trim().toLowerCase();

    const filtered = MENU_DATA.filter((item) => {
      const matchCourse = selectedCourse === "All" || item.course === selectedCourse;
      const matchDiet = diet === "All" || item.diet === diet;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchCourse && matchDiet && matchQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="surface-card p-5 text-center text-secondary">
          <i class="bi bi-search fs-2 d-block mb-2"></i>
          No dishes match your current filter. Try clearing the search or selecting another course.
        </div>
      `;
      return;
    }

    const coursesToRender = selectedCourse === "All" ? COURSES_ORDER : [selectedCourse];

    container.innerHTML = coursesToRender
      .map((course) => {
        const items = filtered.filter((i) => i.course === course);
        if (items.length === 0) return "";

        return `
          <div class="mb-5">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="h5 mb-0 course-heading">${escapeHTML(course)}</h2>
              <span class="text-secondary small">${items.length} item${items.length > 1 ? "s" : ""}</span>
            </div>
            <div class="row g-3">
              ${items
                .map(
                  (item) => `
                <div class="col-md-6">
                  <div class="surface-card p-3 p-md-4 h-100">
                    <div class="d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
                          <h3 class="fw-bold mb-0 fs-6">${escapeHTML(item.name)}</h3>
                          <span class="badge ${
                            item.diet === "Veg"
                              ? "bg-success-subtle text-success border border-success-subtle"
                              : "bg-danger-subtle text-danger border border-danger-subtle"
                          }">${escapeHTML(item.diet)}</span>
                          ${
                            item.badge
                              ? `<span class="badge bg-warning-subtle text-dark border border-warning-subtle">${escapeHTML(
                                  item.badge
                                )}</span>`
                              : ""
                          }
                        </div>
                        <p class="text-secondary small mb-0">${escapeHTML(item.description)}</p>
                      </div>
                      <div class="price-tag">₹${item.price}</div>
                    </div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  courseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCourse = btn.dataset.course;
      courseButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderMenu();
    });
  });

  dietSelect.addEventListener("change", renderMenu);
  searchInput.addEventListener("input", renderMenu);
  renderMenu();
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
function initGalleryPage() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  let selectedGalleryCat = "All";
  let galleryModalInstance = null;
  const filterButtons = document.querySelectorAll("#gallery-filter-buttons button");

  function renderGallery() {
    const items =
      selectedGalleryCat === "All"
        ? GALLERY_DATA
        : GALLERY_DATA.filter((g) => g.category === selectedGalleryCat);

    grid.innerHTML = items
      .map(
        (item, idx) => `
        <div class="col-sm-6 col-lg-4">
          <div class="surface-card h-100 overflow-hidden">
            <img
              src="${item.image}"
              alt="${escapeHTML(item.title)}"
              class="gallery-img"
              data-gallery-idx="${idx}"
            />
            <div class="p-3">
              <span class="badge bg-light text-dark border mb-1">${escapeHTML(item.category)}</span>
              <h2 class="h6 fw-bold mb-1">${escapeHTML(item.title)}</h2>
              <p class="text-secondary small mb-0">${escapeHTML(item.caption)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    grid.querySelectorAll(".gallery-img").forEach((img) => {
      img.addEventListener("click", () => {
        const item = items[Number(img.dataset.galleryIdx)];
        if (!item) return;
        document.getElementById("galleryModalTitle").textContent = item.title;
        document.getElementById("galleryModalImg").src = item.image;
        document.getElementById("galleryModalImg").alt = item.title;
        document.getElementById("galleryModalCaption").textContent = item.caption;
        if (!galleryModalInstance) {
          galleryModalInstance = new bootstrap.Modal(document.getElementById("galleryModal"));
        }
        galleryModalInstance.show();
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedGalleryCat = btn.dataset.gallery;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderGallery();
    });
  });

  renderGallery();
}

// ==================== 5. TESTIMONIALS PAGE ====================
function initTestimonialsPage() {
  const listContainer = document.getElementById("testimonials-list");
  const form = document.getElementById("testimonial-form");
  if (!listContainer || !form) return;

  function renderStars(count) {
    const n = Math.max(1, Math.min(5, Number(count) || 5));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  function renderTestimonials() {
    const items = loadTestimonials();
    listContainer.innerHTML = items
      .map(
        (t) => `
        <div class="col-md-6">
          <div class="surface-card p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="star-rating fs-6">${renderStars(t.rating)}</span>
                <span class="text-secondary small">${escapeHTML(t.date)}</span>
              </div>
              <p class="mb-3">"${escapeHTML(t.comment)}"</p>
            </div>
            <div class="border-top pt-2">
              <div class="fw-bold small">${escapeHTML(t.name)}</div>
              <div class="text-secondary" style="font-size: 0.8rem;">${escapeHTML(t.role || "Verified Guest")}</div>
            </div>
          </div>
        </div>
      `
      )
      .join("");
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

    const current = loadTestimonials();
    const nowLabel = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });
    current.unshift({
      id: Date.now(),
      name,
      role,
      rating,
      date: nowLabel,
      comment
    });
    saveTestimonials(current);
    renderTestimonials();

    alertBox.className = "alert alert-success mt-3 py-2 small";
    alertBox.textContent = "Thank you! Your testimonial has been published.";
    form.reset();
  });

  renderTestimonials();
}

// ==================== 6. CONTACT PAGE ====================
function initContactPage() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = document.getElementById("contact-alert");

    const name = document.getElementById("cnt-name").value.trim();
    const email = document.getElementById("cnt-email").value.trim();
    const subject = document.getElementById("cnt-subject").value.trim();
    const message = document.getElementById("cnt-message").value.trim();

    if (!name || !email || !subject || !message) {
      alertBox.className = "alert alert-danger mt-4";
      alertBox.textContent = "Please complete all required fields before sending.";
      return;
    }

    const inquiries = JSON.parse(localStorage.getItem(STORAGE_KEYS.inquiries) || "[]");
    inquiries.unshift({ name, email, subject, message, sentAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));

    alertBox.className = "alert alert-success mt-4";
    alertBox.textContent = `Thanks, ${name}! Your inquiry about "${subject}" has been recorded.`;
    form.reset();
  });
}

// ==================== BOOTSTRAP INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "menu") initMenuPage();
  if (page === "book-table") initBookTablePage();
  if (page === "gallery") initGalleryPage();
  if (page === "testimonials") initTestimonialsPage();
  if (page === "contact") initContactPage();
});
