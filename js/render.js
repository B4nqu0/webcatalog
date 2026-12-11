import { safeText, safeHref } from "./safe.js";

export function createCard(item, favorites = []) {
  const article = document.createElement("article");
  article.dataset.id = safeText(item.name);

  const title = document.createElement("h3");
  title.textContent = safeText(item.name);
  
  const image = document.createElement("img");
  const images = {
    "Ubuntu": "img/Ubuntu.svg",
    "Debian": "img/Debian.svg",
    "Fedora": "img/Fedora.svg",
    "Arch Linux": "img/Arch_Linux.svg",
    "Linux Mint": "img/Linux_Mint.svg",
    "NixOS": "img/Nix.svg"
  };
  image.src = safeHref(images[item.name]);
  image.alt = "Логотип " + safeText(item.name);
  image.width = 200;
  image.height = 150;
  image.loading = "lazy";

  const details = document.createElement("dl");

  const dt1 = document.createElement("dt");
  dt1.textContent = "Сімейство";

  const dd1 = document.createElement("dd");
  dd1.textContent = safeText(item.family);

  const dt2 = document.createElement("dt");
  dt2.textContent = "Пакетний менеджер";

  const dd2 = document.createElement("dd");
  dd2.textContent = safeText(item.package_manager);

  const dt3 = document.createElement("dt");
  dt3.textContent = "Перший випуск";

  const dd3 = document.createElement("dd");
  dd3.textContent = safeText(item.release_year);

  const dt4 = document.createElement("dt");
  dt4.textContent = "Робоче середовище";

  const dd4 = document.createElement("dd");
  dd4.textContent = safeText(item.desktop);

  details.append(dt1, dd1, dt2, dd2, dt3, dd3, dt4, dd4);

  const list = document.createElement("ul");

  const item1 = document.createElement("li");
  item1.textContent = safeText(item.stability);

  list.append(item1);

  const favoriteButton = document.createElement("button");
  favoriteButton.type = "button";
  favoriteButton.className = "favorite-button";
  const isFavorite = favorites.includes(item.name);
  if (isFavorite) {
    favoriteButton.textContent = "★ В обраному";
  } else {
    favoriteButton.textContent = "☆ Додати в обране";
  }
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));

  const link = document.createElement("a");
  link.href = "item.html";
  link.textContent = "Переглянути інформацію про " + safeText(item.name);

  const linkContainer = document.createElement("p");
  linkContainer.append(link);

  article.append(title, image, details, list, favoriteButton, linkContainer);
  
  return article;
}

export function renderCards(list, container, favorites = []) {
  container.replaceChildren();
  container.setAttribute("aria-busy", "false");

  list.forEach(item => {
    const card = createCard(item, favorites);
    container.append(card);
  });
}

export function renderEmpty(container, message) {
  container.replaceChildren();
  container.setAttribute("aria-busy", "false");
  
  const text = document.createElement("p");
  text.textContent = safeText(message);

  container.append(text);
}

export function renderError(container, message, onRetry) {
  container.replaceChildren();
  container.setAttribute("aria-busy", "false");

  const text = document.createElement("p");
  text.setAttribute("role", "alert");
  text.textContent = safeText(message);

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Спробувати ще раз";

  button.addEventListener("click", onRetry);

  container.append(text, button);
}

export function renderLoading(container) {
  container.setAttribute("aria-busy", "true");
  container.replaceChildren();

  const text = document.createElement("p");
  text.textContent = "Завантаження каталогу...";

  container.append(text);
}
