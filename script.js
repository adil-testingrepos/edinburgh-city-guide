(function () {
  "use strict";

  const STORAGE_KEY = "visit_edinburgh_favourites_v1";

  function getFavourites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveFavourites(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function updateCountBadges(items) {
    const badges = document.querySelectorAll("[data-fav-count]");
    badges.forEach((badge) => {
      badge.textContent = String(items.length);
    });
  }

  function syncCardButtons(items) {
    const savedIds = new Set(items.map((item) => item.id));
    const cards = document.querySelectorAll(".card[data-id]");

    cards.forEach((card) => {
      const button = card.querySelector("[data-fav-btn]");
      if (!button) return;

      const isSaved = savedIds.has(card.dataset.id);
      button.textContent = isSaved ? "Saved in Favourites" : "Add to Favourites";
      button.setAttribute("aria-pressed", String(isSaved));
    });
  }

  function renderFavouritesPage(items) {
    const listContainer = document.querySelector("[data-fav-list]");
    if (!listContainer) return;

    listContainer.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No favourites saved yet. Visit Attractions to bookmark places.";
      listContainer.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const article = document.createElement("article");
      article.className = "card";

      const body = document.createElement("div");
      body.className = "card-body";

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.category || "Attraction";

      const title = document.createElement("h3");
      title.textContent = item.title || item.id;

      const location = document.createElement("p");
      location.className = "card-location";
      location.textContent = item.location || "Edinburgh";

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const enquireLink = document.createElement("a");
      enquireLink.className = "btn btn-dark";
      enquireLink.href = `contact.html?attraction=${encodeURIComponent(item.title || "")}`;
      enquireLink.textContent = "Enquire";

      const removeBtn = document.createElement("button");
      removeBtn.className = "btn btn-outline-thistle";
      removeBtn.type = "button";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        const next = getFavourites().filter((fav) => fav.id !== item.id);
        saveFavourites(next);
        updateCountBadges(next);
        renderFavouritesPage(next);
      });

      actions.append(enquireLink, removeBtn);
      body.append(badge, title, location, actions);
      article.appendChild(body);
      listContainer.appendChild(article);
    });
  }

  function initNavToggle() {
    const toggle = document.querySelector(".nav-toggle");
    const navList = document.querySelector(".nav-list");
    if (!toggle || !navList) return;

    toggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function initFavouriteButtons() {
    const cards = document.querySelectorAll(".card[data-id]");
    cards.forEach((card) => {
      const button = card.querySelector("[data-fav-btn]");
      if (!button) return;

      button.addEventListener("click", () => {
        const id = card.dataset.id;
        const current = getFavourites();
        const exists = current.some((item) => item.id === id);

        const next = exists
          ? current.filter((item) => item.id !== id)
          : current.concat({
              id,
              title: card.dataset.title || id,
              category: card.dataset.category || "Attraction",
              location: card.dataset.location || "Edinburgh"
            });

        saveFavourites(next);
        updateCountBadges(next);
        syncCardButtons(next);
        renderFavouritesPage(next);
      });
    });
  }

  function initClearFavourites() {
    const clearBtn = document.querySelector("[data-clear-favs]");
    if (!clearBtn) return;

    clearBtn.addEventListener("click", () => {
      saveFavourites([]);
      updateCountBadges([]);
      renderFavouritesPage([]);
      syncCardButtons([]);
    });
  }

  function initFilterAndSearch() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const searchInput = document.getElementById("attraction-search");
    const cards = Array.from(document.querySelectorAll(".card[data-category]"));
    if (!filterButtons.length && !searchInput) return;

    let activeCategory = "All";

    function applyFilters() {
      const term = (searchInput ? searchInput.value : "").trim().toLowerCase();

      cards.forEach((card) => {
        const category = card.dataset.category || "";
        const haystack = [
          card.dataset.title || "",
          card.dataset.location || "",
          category,
          card.textContent || ""
        ]
          .join(" ")
          .toLowerCase();

        const matchesCategory = activeCategory === "All" || category === activeCategory;
        const matchesTerm = !term || haystack.includes(term);
        card.style.display = matchesCategory && matchesTerm ? "" : "none";
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter || "All";
        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("btn-dark", isActive);
          b.classList.toggle("btn-outline-thistle", !isActive);
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }

  function initContactForm() {
    const form = document.getElementById("enquiry-form");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const preselected = params.get("attraction");
    const select = form.querySelector("#attraction");
    if (preselected && select) {
      const match = Array.from(select.options).find((opt) => opt.value === preselected);
      if (match) select.value = preselected;
    }

    const statusEl = document.getElementById("form-status");
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = (form.querySelector("#full-name")?.value || "").trim();
      const email = (form.querySelector("#email")?.value || "").trim();
      const message = (form.querySelector("#message")?.value || "").trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        if (statusEl) {
          statusEl.style.color = "#9b2c2c";
          statusEl.textContent = "Please enter your name, a valid email address, and a message.";
        }
        return;
      }

      if (statusEl) {
        statusEl.style.color = "#6e3b6e";
        statusEl.textContent = "Thank you — your enquiry has been validated locally for this prototype.";
      }
      form.reset();
    });
  }


  function logAnalytics(eventName, detail) {
    try {
      const key = "visit_edinburgh_analytics_v1";
      const log = JSON.parse(localStorage.getItem(key) || "[]");
      log.push({ event: eventName, detail: detail || "", page: window.location.pathname, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(log.slice(-50)));
    } catch (error) {
      // Ignore storage errors
    }
  }

  function initDetailsToggles() {
    const buttons = document.querySelectorAll("[data-details-btn]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const isHidden = panel.hasAttribute("hidden");
        if (isHidden) {
          panel.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
          btn.textContent = "Hide Details";
          logAnalytics("details_open", panelId);
        } else {
          panel.setAttribute("hidden", "");
          btn.setAttribute("aria-expanded", "false");
          btn.textContent = "View Details";
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialFavourites = getFavourites();
    initNavToggle();
    initFavouriteButtons();
    initClearFavourites();
    initFilterAndSearch();
    initContactForm();
    initDetailsToggles();
    logAnalytics("page_view", document.title);
    updateCountBadges(initialFavourites);
    syncCardButtons(initialFavourites);
    renderFavouritesPage(initialFavourites);
  });
})();
