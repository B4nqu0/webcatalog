import { loadDevices } from "./api.js";

import {
  getCategories,
  applyFilters
} from "./catalog.js";

import {
  renderCards,
  renderEmpty,
  renderLoading,
  renderError
} from "./render.js";

import { safeParse, safeText } from "./safe.js";

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const directionSelect = document.querySelector("#direction");
const resetButton = document.querySelector("#reset");

const catalogGrid = document.querySelector("#catalog-grid");
const counter = document.querySelector("#counter");
let items = [];
let hasLoaded = false;
let controller;
let timeoutId;

function renderCategories() {
  categorySelect.replaceChildren(categorySelect.options[0]);

  getCategories(items).forEach(category => {
    const option = document.createElement("option");
    option.value = safeText(category);
    option.textContent = safeText(category);
    categorySelect.append(option);
  });
}

function restoreFilters() {
  searchInput.value = state.query;
  sortSelect.value = state.sort;
  directionSelect.value = state.direction;
  const categories = getCategories(items);
  if (state.family !== "") {
    if (categories.includes(state.family) === false) {
      state.family = "";
    }
  }
  categorySelect.value = state.family;
}

let state = {
  family: "",
  query: "",
  sort: "name",
  direction: "asc"
};

function saveFilters() {
  try {
    localStorage.setItem("filters", JSON.stringify(state));
  } catch {
    console.log("Не вдалося зберегти налаштування фільтрів");
  }
}

function loadSavedFilters() {
  let savedFilters = null;

  try {
    savedFilters = localStorage.getItem("filters");
  } catch {
    savedFilters = null;
  }

  savedFilters = safeParse(savedFilters, {});

  if (savedFilters !== null) {
    if (typeof savedFilters === "object") {
      if (Array.isArray(savedFilters) === false) {
        if (typeof savedFilters.family === "string") {
          state.family = savedFilters.family;
        }

        if (typeof savedFilters.query === "string") {
          state.query = savedFilters.query;
        }

        if (savedFilters.sort === "name") {
          state.sort = savedFilters.sort;
        }
        if (savedFilters.sort === "release_year") {
          state.sort = savedFilters.sort;
        }
        if (savedFilters.direction === "asc") {
          state.direction = savedFilters.direction;
        }
        if (savedFilters.direction === "desc") {
          state.direction = savedFilters.direction;
        }
      }
    }
  }
}

let searchTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);

  searchTimer = setTimeout(() => {
    state.query = searchInput.value;
    saveFilters();
    update();
  }, 300);
});

categorySelect.addEventListener("change", () => {
  state.family = categorySelect.value;
  saveFilters();
  update();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  saveFilters();
  update();
});

directionSelect.addEventListener("change", () => {
  state.direction = directionSelect.value;
  saveFilters();
  update();
});

resetButton.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "";
  sortSelect.value = "name";
  directionSelect.value = "asc";

  state = {
    family: "",
    query: "",
    sort: "name",
    direction: "asc"
  };
  saveFilters();
  update();
});

function update() {
  if (!hasLoaded) {
    return;
  }
  const list = applyFilters(items, state);
  if (list.length === 0) {
    renderEmpty(catalogGrid, "Нічого не знайдено за цим запитом");
  } else {
    renderCards(list, catalogGrid, favorites);
  }
  counter.textContent = `Знайдено: ${list.length} з ${items.length}`;
}

async function loadCatalog() {
  clearTimeout(timeoutId);
  if (controller) {
    controller.abort();
  }
  controller = new AbortController();
  let timedOut = false;
  const currentController = controller;
  const currentTimeoutId = setTimeout(() => {
    timedOut = true;
    currentController.abort();
  }, 10000);
  timeoutId = currentTimeoutId;
  renderLoading(catalogGrid);

  try {
    items = await loadDevices(currentController.signal);
    hasLoaded = true;
    renderCategories();
    loadSavedFilters();
    restoreFilters();
    if (items.length === 0) {
      renderEmpty(catalogGrid, "Каталог поки не містить дистрибутивів.");
      counter.textContent = "Знайдено: 0 з 0";
      return;
    }
    update();
  } catch (error) {
    if (error.name === "AbortError" && !timedOut) {
      return;
    }
    
    let message;
    if (timedOut) {
      message = "Час очікування перевищено. Спробуйте ще раз.";
    } else {
      message = `Не вдалося завантажити каталог. ${error.message}`;
    }
    renderError(catalogGrid, message, loadCatalog);
  } finally {
    clearTimeout(currentTimeoutId);
  }
}

catalogGrid.addEventListener("click", event => { //Один обробник на контейнер (делегування)
  const button = event.target.closest(".favorite-button");
  if (!button) {
    return;
  }
  const card = button.closest("article");
  const name = card.dataset.id;
  if (favorites.includes(name)) {
    favorites = favorites.filter(item => item !== name);
  } else {
    favorites.push(name);
  }

  //Збереження стану в localStorage
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } catch {
    console.log("Не вдалося зберегти обране");
  }
  update();
});

let favorites = [];
let savedFavorites = [];

try {
  savedFavorites = localStorage.getItem("favorites");
} catch {
  savedFavorites = null;
}

favorites = safeParse(savedFavorites, []);

if (Array.isArray(favorites)) {
  favorites = favorites.filter(item => typeof item === "string");
} else {
  favorites = [];
}

loadCatalog();