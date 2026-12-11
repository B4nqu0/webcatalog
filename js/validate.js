export function validateForm(formData) {
  const errors = [];

  const name = formData.get("name").trim();
  const family = formData.get("family");
  const package_manager = formData.get("package_manager").trim();
  const release_year = formData.get("release_year");
  const desktop = formData.get("desktop").trim();
  const stability = formData.get("stability");
  const description = formData.get("description").trim();

  if (name.length < 2) {
    errors.push({
      field: "name",
      message: "Назва повинна містити від 2 до 50 символів"
    });
  } else if (name.length > 50) {
    errors.push({
      field: "name",
      message: "Назва повинна містити від 2 до 50 символів"
    });
  }
  
  const allowedFamilies = [
    "Debian",
    "Ubuntu",
    "Red Hat",
    "Arch",
    "Nix"
  ];

if (allowedFamilies.includes(family) === false) {
  errors.push({
    field: "family",
    message: "Оберіть правильне сімейство"
  });
}

  if (package_manager.length < 2) {
    errors.push({
      field: "package_manager",
      message: "Назва пакетного менеджера повинна містити від 2 до 30 символів"
    });
  } else if (package_manager.length > 30) {
    errors.push({
      field: "package_manager",
      message: "Назва пакетного менеджера повинна містити від 2 до 30 символів"
    });
  }

  const year = Number(release_year);

  if (Number.isInteger(year) === false) {
    errors.push({
      field: "release_year",
      message: "Введіть цілий рік від 1991 до 2100"
    });
  } else if (year < 1991) {
    errors.push({
      field: "release_year",
      message: "Введіть цілий рік від 1991 до 2100"
    });
  } else if (year > 2100) {
    errors.push({
      field: "release_year",
      message: "Введіть цілий рік від 1991 до 2100"
    });
  }

  if (desktop.length < 2) {
    errors.push({
      field: "desktop",
      message: "Назва робочого середовища повинна містити від 2 до 40 символів"
    });
  } else if (desktop.length > 40) {
    errors.push({
      field: "desktop",
      message: "Назва робочого середовища повинна містити від 2 до 40 символів"
    });
  }

  const allowedStability = [
    "Stable",
    "Rolling Release"
  ];

  if (allowedStability.includes(stability) === false) {
    errors.push({
      field: "stability",
      message: "Оберіть правильний тип релізу"
    });
  }

  if (description.length < 10) {
    errors.push({
      field: "description",
      message: "Опис повинен містити від 10 до 500 символів"
    });
  } else if (description.length > 500) {
    errors.push({
      field: "description",
      message: "Опис повинен містити від 10 до 500 символів"
    });
  }

  return errors;
}
