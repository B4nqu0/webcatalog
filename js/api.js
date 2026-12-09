export async function getJSON(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status}`);
  }

  return response.json();
}


export async function loadDevices(signal) {
  return getJSON("./data/devices.json", { signal });
}
