const gallery = document.getElementById("gallery");
const categoryFilter = document.getElementById("categories");
const compactView = document.getElementById("compact-view");
const cardTemplate = document.getElementById("icon-card");
const search = document.getElementById("q");
const count = document.getElementById("count");
const hex = document.getElementById("hex");
const picker = document.getElementById("picker");
const palette = document.getElementById("palette");
const swatches = document.getElementById("swatches");
const size = document.getElementById("size");
const iconStyle = document.getElementById("icon-style");
const includeName = document.getElementById("include-name");
let colour = defaultColour;
let selectedCategory = "all";
const favorites = new Set(
  icons.filter((icon) => readPreference(`favorite-${icon.key}`) === "true").map((icon) => icon.key)
);

function readPreference(name) {
  try {
    return localStorage.getItem(`crafted-icons-${name}`);
  } catch {
    return null;
  }
}

function savePreference(name, value) {
  try {
    localStorage.setItem(`crafted-icons-${name}`, value);
  } catch {
    // The selection still applies on the current page.
  }
}

const categoryNames = new Map(categories);
// An icon with a missing or misspelt category is still shown, under "Other".
if (icons.some((icon) => !categoryNames.has(icon.category))) categoryNames.set("other", "Other");

function categoryOf(icon) {
  return categoryNames.has(icon.category) ? icon.category : "other";
}

function svg(icon, pixels = 280, ink = colour) {
  return renderIconSvg(icon, iconStyle.value, pixels, ink);
}

function iconName(icon) {
  return `crafted-${icon.key}`;
}

function filenameStem(icon) {
  const styleSuffix = iconStyle.value === "small" ? "-small" : "";
  return `${iconName(icon)}-${colour.slice(1).toLowerCase()}${styleSuffix}`;
}

function png(icon, pixels, ink) {
  const url = URL.createObjectURL(new Blob([svg(icon, pixels, ink)], { type: "image/svg+xml" }));
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = pixels;
        canvas.getContext("2d").drawImage(image, 0, 0, pixels, pixels);
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("PNG conversion failed"));
        }, "image/png");
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("SVG rendering failed"));
    };
    image.src = url;
  });
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

function showStatus(status, message, error = false) {
  status.textContent = message;
  status.classList.toggle("error", error);
}

function createCard(icon) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const art = card.querySelector(".art");
  art.innerHTML = svg(icon);
  if (iconStyle.value === "small") {
    const rowSize = 16;
    const preview = document.createElement("span");
    preview.className = "row-preview";
    preview.innerHTML = `${svg(icon, rowSize)}<span>${rowSize} px</span>`;
    art.classList.add("has-row-preview");
    art.append(preview);
  }
  card.querySelector(".name").textContent = icon.name;
  card.querySelector(".desc").textContent = icon.desc;
  const favorite = card.querySelector(".favorite-toggle");
  const [copy, copySvg, downloadPng, downloadSvg] = card.querySelectorAll(".buttons button");
  const status = card.querySelector(".status");

  favorite.setAttribute("aria-label", `Favorite ${icon.name}`);
  function updateStar() {
    const starred = favorites.has(icon.key);
    favorite.textContent = starred ? "★" : "☆";
    favorite.title = starred ? "Remove from Favorites" : "Add to Favorites";
    favorite.setAttribute("aria-pressed", String(starred));
  }
  updateStar();
  favorite.addEventListener("click", () => {
    const starred = !favorites.has(icon.key);
    if (starred) favorites.add(icon.key);
    else favorites.delete(icon.key);
    savePreference(`favorite-${icon.key}`, String(starred));

    if (selectedCategory === "favorites") {
      render();
      categoryFilter.querySelector('[data-category="favorites"]').focus();
    } else {
      updateStar();
    }
  });

  for (const [button, action] of [
    [copy, "Copy PNG"], [copySvg, "Copy SVG"],
    [downloadPng, "Download PNG"], [downloadSvg, "Download SVG"],
  ]) {
    button.setAttribute("aria-label", `${action} for ${icon.name}`);
  }

  copy.addEventListener("click", async () => {
    if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
      showStatus(status, "Clipboard unavailable in this browser context. Use PNG download.", true);
      return;
    }

    const pixels = Number(size.value);
    const ink = colour;
    const name = includeName.checked ? iconName(icon) : "";
    copy.disabled = true;
    showStatus(status, "Copying…");
    try {
      // Start the clipboard write within the click, while user activation is available.
      const formats = { "image/png": png(icon, pixels, ink) };
      if (name) formats["text/plain"] = new Blob([name], { type: "text/plain" });
      await navigator.clipboard.write([new ClipboardItem(formats)]);
      showStatus(status, name
        ? `Copied ${pixels} × ${pixels} PNG and name: ${name}.`
        : `Copied ${pixels} × ${pixels} PNG to clipboard.`
      );
    } catch {
      showStatus(status, "Clipboard access was blocked. Use PNG download.", true);
    } finally {
      copy.disabled = false;
    }
  });

  copySvg.addEventListener("click", async () => {
    const bytes = new TextEncoder().encode(svg(icon));
    const encodedSvg = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
    try {
      await navigator.clipboard.writeText(`data:image/svg+xml;base64,${encodedSvg}`);
      showStatus(status, "SVG data URL copied.");
    } catch {
      showStatus(status, "Clipboard access was blocked. Use SVG download.", true);
    }
  });

  downloadPng.addEventListener("click", async () => {
    const pixels = Number(size.value);
    const ink = colour;
    const filename = iconStyle.value === "small"
      ? `${iconName(icon)}.png`
      : `${filenameStem(icon)}-${pixels}.png`;
    try {
      download(await png(icon, pixels, ink), filename);
      showStatus(status, "PNG download started.");
    } catch {
      showStatus(status, "PNG export failed.", true);
    }
  });

  downloadSvg.addEventListener("click", () => {
    const filename = `${filenameStem(icon)}.svg`;
    download(new Blob([svg(icon)], { type: "image/svg+xml" }), filename);
    showStatus(status, "SVG download started.");
  });

  return card;
}

function createSection(name, members) {
  const section = document.createElement("section");
  section.className = "category";
  const heading = document.createElement("h2");
  heading.textContent = name;
  const grid = document.createElement("div");
  grid.className = "grid";
  grid.append(...members.map(createCard));
  section.append(heading, grid);
  return section;
}

function render() {
  const query = search.value.toLowerCase().trim();
  const matches = icons.filter((icon) =>
    `${icon.name} ${icon.key} ${icon.desc} ${categoryNames.get(categoryOf(icon))}`.toLowerCase().includes(query)
  );
  const inCategory = (id) => {
    if (id === "all") return matches;
    if (id === "favorites") return matches.filter((icon) => favorites.has(icon.key));
    return matches.filter((icon) => categoryOf(icon) === id);
  };
  const shown = inCategory(selectedCategory);
  count.textContent = `${shown.length} of ${icons.length} icons · ${colour}`;

  // The number on each category follows the search, so matches elsewhere stay visible.
  for (const button of categoryFilter.children) {
    button.setAttribute("aria-pressed", String(button.dataset.category === selectedCategory));
    const tally = button.querySelector("span");
    if (tally) tally.textContent = inCategory(button.dataset.category).length;
  }

  if (shown.length) {
    const sections = [];
    for (const [id, name] of categoryNames) {
      const members = shown.filter((icon) => categoryOf(icon) === id);
      if (members.length) sections.push(createSection(name, members));
    }
    gallery.replaceChildren(...sections);
  } else if (selectedCategory === "favorites") {
    const message = document.createElement("p");
    message.textContent = favorites.size ? "No matching favorites." : "Star an icon to add it here.";
    gallery.replaceChildren(message);
  } else {
    const isEmpty = selectedCategory !== "all" && !icons.some((icon) => categoryOf(icon) === selectedCategory);
    const place = selectedCategory === "all" ? "" : ` in ${categoryNames.get(selectedCategory)}`;
    const message = document.createElement("p");
    message.textContent = isEmpty ? `No icons${place} yet.` : `No matching icons${place}.`;
    gallery.replaceChildren(message);
  }
}

function previewBackground(ink) {
  const [red, green, blue] = ink.slice(1).match(/../g).map((hex) => {
    const channel = parseInt(hex, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  // Use a contrasting preview surface when the ink is too close to the theme's surface.
  if (luminance < 0.16) return "light";
  if (luminance > 0.26) return "dark";
  return "auto";
}

function normalizeColour(value) {
  const match = /^#?([0-9a-f]{6})$/i.exec(value.trim());
  return match ? `#${match[1].toUpperCase()}` : null;
}

function setColour(value) {
  const normalized = normalizeColour(value);
  if (!normalized) {
    hex.setAttribute("aria-invalid", "true");
    return;
  }
  colour = normalized;
  savePreference("colour", colour);
  renderColour();
}

function renderColour() {
  gallery.dataset.preview = previewBackground(colour);
  hex.value = colour;
  hex.removeAttribute("aria-invalid");
  picker.value = colour.toLowerCase();
  for (const button of swatches.children) {
    button.setAttribute("aria-pressed", String(button.dataset.colour === colour));
  }
  render();
}

function renderSwatches() {
  const buttons = palettes[palette.value].map(([name, value]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch";
    button.dataset.colour = value;
    button.style.backgroundColor = value;
    button.title = `${name} ${value}`;
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-pressed", String(value === colour));
    button.addEventListener("click", () => setColour(value));
    return button;
  });
  swatches.replaceChildren(...buttons);
}

for (const [id, name] of [["all", "All"], ["favorites", "★"], ...categoryNames]) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.category = id;
  if (id === "favorites") {
    button.textContent = name;
    button.title = "Favorites";
    button.setAttribute("aria-label", "Favorites");
  } else {
    button.append(name, document.createElement("span"));
  }
  button.addEventListener("click", () => {
    selectedCategory = id;
    render();
  });
  categoryFilter.append(button);
}

picker.addEventListener("input", () => setColour(picker.value));
palette.addEventListener("change", () => {
  savePreference("palette", palette.value);
  renderSwatches();
});
size.addEventListener("change", () => savePreference("size", size.value));
compactView.addEventListener("click", () => {
  const active = gallery.classList.toggle("compact-view");
  compactView.setAttribute("aria-pressed", String(active));
});
hex.addEventListener("input", () => setColour(hex.value));
hex.addEventListener("blur", () => {
  hex.value = colour;
  hex.removeAttribute("aria-invalid");
});
document.getElementById("reset").addEventListener("click", () => setColour(defaultColour));
search.addEventListener("input", render);
iconStyle.addEventListener("change", render);

for (const select of [palette, size]) {
  const savedValue = readPreference(select.id);
  if (Array.from(select.options).some((option) => option.value === savedValue)) {
    select.value = savedValue;
  }
}
colour = normalizeColour(readPreference("colour") ?? "") ?? defaultColour;
renderSwatches();
renderColour();
