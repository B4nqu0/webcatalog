import { items } from "./data.js";

// lab 7
import {
  getCategories,
  applyFilters
} from "./catalog.js";

import {
  renderCards,
  renderEmpty
} from "./render.js";

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const directionSelect = document.querySelector("#direction");
const resetButton = document.querySelector("#reset");

const catalogGrid = document.querySelector("#catalog-grid");
const counter = document.querySelector("#counter");

let state = {
  family: "",
  query: "",
  sort: "name",
  direction: "asc"
};

let searchTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);

  searchTimer = setTimeout(() => {
    state.query = searchInput.value;
    update();
  }, 300);
});

getCategories(items).forEach(category => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categorySelect.append(option);
});

categorySelect.addEventListener("change", () => {
  state.family = categorySelect.value;
  update();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  update();
});

directionSelect.addEventListener("change", () => {
  state.direction = directionSelect.value;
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

  update();
});

function update() {
  const list = applyFilters(items, state);
  if (list.length === 0) {
    renderEmpty(catalogGrid, "Нічого не знайдено за цим запитом");
  } else {
    renderCards(list, catalogGrid, favorites);
  }
  counter.textContent = `Знайдено: ${list.length} з ${items.length}`;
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
  localStorage.setItem("favorites", JSON.stringify(favorites));
  update();
});

let favorites = [];

try {
  const savedFavorites = localStorage.getItem("favorites");
  if (savedFavorites) {
    favorites = JSON.parse(savedFavorites);
  }
} catch {
  favorites = [];
}

update();
// lab 6
// import {
//   filterByCategory,
//   filterByRange,
//   search,
//   sortBy,
//   getCategories,
//   countByCategory,
//   findById,
//   applyFilters,
//   getStats,
//   filterByStability,
// } from "./catalog.js";

// console.log("Усі дистрибутиви:", items);

// console.log("Фільтр за сімейством:", filterByCategory(items, "Debian"));

// console.log("Фільтр за роком:", filterByRange(items, "release_year", 2000, 2010));

// console.log("Пошук:", search(items, "linux"));

// console.log("Сортування:", sortBy(items, "name"));

// console.log("Сімейства:", getCategories(items));

// console.log("Кількість за сімействами:", countByCategory(items));

// console.log("Пошук за назвою:", findById(items, "Ubuntu"));

// console.log("Комбіновані фільтри:", applyFilters(items, {
//   family: "Debian",
//   sort: "release_year",
//   direction: "asc"
// }));

// console.log("Статистика:", getStats(items));

// console.log("Фільтр за стабільністю:", filterByStability(items, "LTS"));