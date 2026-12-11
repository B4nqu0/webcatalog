export function safeText(value) {
  if (value === null) {
    return "";
  }

  if (value === undefined) {
    return "";
  }
  return String(value);
}

export function safeHref(value) {
  if (typeof value !== "string") {
    return "#";
  }

  if (value.trim() === "") {
    return "#";
  }

  try {
    const url = new URL(value, window.location.href);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "#";
    }

    return url.href;
  } catch {
    return "#";
  }
}

export function safeParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

