import { items } from "./data.js";
import { renderCards } from "./render.js";

const form = document.querySelector("form");
const catalogGrid = document.querySelector("#catalog-grid");
const successMessage = document.querySelector("#success-message");

form.addEventListener("submit", event => {
  event.preventDefault();
  clearErrors();
  const formData = new FormData(form);

  const errors = validateForm(formData);
  showErrors(errors);
  if (Object.keys(errors).length > 0) {
    return;
  };
  const name = formData.get("name");
  const family = formData.get("family");
  const package_manager = formData.get("package_manager");
  const release_year = formData.get("release_year");
  const desktop = formData.get("desktop");
  const stability = formData.get("stability");
  const newItem = {
    name: name,
    family: family,
    package_manager: package_manager,
    release_year: Number(release_year),
    desktop: desktop,
    stability: stability
  };
  items.push(newItem);
  renderCards(items, catalogGrid);
  form.reset();
  successMessage.textContent = "Дистрибутив успішно додано!";
});


function validateForm(formData) {
  const errors = {};
  if (!formData.get("name").trim()) {
    errors.name = "Введіть назву дистрибутива";
  }
  if (!formData.get("family")) {
    errors.family = "Оберіть сімейство";
  }
  if (!formData.get("package_manager").trim()) {
    errors.package_manager = "Введіть пакетний менеджер";
  }
  const year = Number(formData.get("release_year"));
  if (!formData.get("release_year") || year < 1991 || year > 2100) {
    errors.release_year = "Введіть правильний рік";
  }
  if (!formData.get("desktop").trim()) {
    errors.desktop = "Введіть робоче середовище";
  }
  if (!formData.get("stability")) {
    errors.stability = "Оберіть тип релізу";
  }
  if (!formData.get("description").trim()) {
    errors.description = "Введіть опис дистрибутива";
  }
  return errors;
}

function showErrors(errors) {
  for (const field in errors) {
    const error = document.querySelector(`#${field}-error`);

    if (field === "stability") {
      const input = document.querySelector("#stability-field");
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      const input = form.elements[field];
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }

    error.textContent = errors[field];
  }
}

function clearErrors() {
  const errorMessages = form.querySelectorAll("[id$='-error']");

  errorMessages.forEach(error => {
    error.textContent = "";
  });

  const invalidFields = form.querySelectorAll(".invalid");

  invalidFields.forEach(input => {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  });
}

renderCards(items, catalogGrid);