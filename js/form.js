import { items } from "./data.js";
import { renderCards } from "./render.js";
import { validateForm as validateFormData } from "./validate.js";

const form = document.querySelector("form");
const catalogGrid = document.querySelector("#catalog-grid");
const successMessage = document.querySelector("#success-message");

form.addEventListener("submit", event => {
  event.preventDefault();
  clearErrors();
  const formData = new FormData(form);

  const errors = validateFormData(formData);
  showErrors(errors);
  if (errors.length > 0) {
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

function showErrors(errors) {
  errors.forEach(errorItem => {
    const field = errorItem.field;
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
    error.textContent = errorItem.message;
  });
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