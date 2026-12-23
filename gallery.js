const galleryUrl = "https://galvanixer.github.io/crafted-icons/";

const grid = document.getElementById("grid");
const cardTemplate = document.getElementById("icon-card");
const search = document.getElementById("q");
const count = document.getElementById("count");
const hex = document.getElementById("hex");
const picker = document.getElementById("picker");
const swatches = document.getElementById("swatches");
const size = document.getElementById("size");
const iconStyle = document.getElementById("icon-style");
const includeName = document.getElementById("include-name");
let colour = defaultColour;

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
  art.style.backgroundColor = colour === "#FFFFFF" ? "#344054" : "";
  card.querySelector(".name").textContent = icon.name;
  card.querySelector(".desc").textContent = icon.desc;
  const [copy, copyPngUrl, copySvgUrl, copySvg, downloadPng, downloadSvg] = card.querySelectorAll("button");
  const status = card.querySelector(".status");
  const copyEmojiName = document.createElement("button");
  copyEmojiName.type = "button";
  copyEmojiName.textContent = "Copy emoji name";
  copyPngUrl.after(copyEmojiName);

  for (const [button, action] of [
    [copy, "Copy PNG"], [copyPngUrl, "Copy PNG URL"],
    [copyEmojiName, "Copy emoji name"],
    [copySvgUrl, "Copy SVG URL"], [copySvg, "Copy SVG markup"],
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

  for (const [button, format, confirmation] of [
    [copyPngUrl, "png", "PNG URL copied. Paste it into Notion’s Upload tab."],
    [copySvgUrl, "svg", "SVG URL copied."],
  ]) {
    button.addEventListener("click", async () => {
      if (!presets.some(([, preset]) => preset === colour)) {
        showStatus(status, "Choose a preset colour for a hosted URL, or download this custom colour.");
        return;
      }

      const path = hostedImagePath(icon, iconStyle.value, colour, format);
      const url = new URL(path, galleryUrl).href;
      try {
        await navigator.clipboard.writeText(url);
        showStatus(status, confirmation);
      } catch {
        showStatus(status, `Copy this URL: ${url}`);
      }
    });
  }

  copyEmojiName.addEventListener("click", async () => {
    const name = iconName(icon);
    try {
      await navigator.clipboard.writeText(name);
      showStatus(status, `Copied ${name}. Paste it into Notion’s Emoji name field.`);
    } catch {
      showStatus(status, `Emoji name: ${name}`);
    }
  });

  copySvg.addEventListener("click", async () => {
    const markup = svg(icon);
    try {
      if (navigator.clipboard?.write && globalThis.ClipboardItem?.supports?.("image/svg+xml")) {
        await navigator.clipboard.write([new ClipboardItem({
          "image/svg+xml": new Blob([markup], { type: "image/svg+xml" }),
          "text/plain": new Blob([markup], { type: "text/plain" }),
        })]);
        showStatus(status, "Copied SVG image and markup to clipboard.");
      } else {
        await navigator.clipboard.writeText(markup);
        showStatus(status, "Copied SVG markup to clipboard.");
      }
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

function render() {
  const query = search.value.toLowerCase().trim();
  const matches = icons.filter((icon) =>
    `${icon.name} ${icon.key} ${icon.desc}`.toLowerCase().includes(query)
  );
  count.textContent = `${matches.length} of ${icons.length} icons · ${colour}`;
  if (matches.length) {
    grid.replaceChildren(...matches.map(createCard));
  } else {
    const message = document.createElement("p");
    message.textContent = "No matching icons.";
    grid.replaceChildren(message);
  }
}

function setColour(value) {
  const normalized = value.trim().replace(/^#?([0-9a-f]{6})$/i, "#$1");
  if (!/^#[0-9a-f]{6}$/i.test(normalized)) {
    hex.setAttribute("aria-invalid", "true");
    return;
  }
  colour = normalized.toUpperCase();
  hex.value = colour;
  hex.removeAttribute("aria-invalid");
  picker.value = colour.toLowerCase();
  for (const button of swatches.children) {
    button.setAttribute("aria-pressed", String(button.dataset.colour === colour));
  }
  render();
}

for (const [name, value] of presets) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "swatch";
  button.dataset.colour = value;
  button.style.backgroundColor = value;
  button.title = `${name} ${value}`;
  button.setAttribute("aria-label", button.title);
  button.addEventListener("click", () => setColour(value));
  swatches.append(button);
}

picker.addEventListener("input", () => setColour(picker.value));
hex.addEventListener("input", () => setColour(hex.value));
hex.addEventListener("blur", () => {
  hex.value = colour;
  hex.removeAttribute("aria-invalid");
});
document.getElementById("reset").addEventListener("click", () => setColour(defaultColour));
search.addEventListener("input", render);
iconStyle.addEventListener("change", render);
setColour(defaultColour);
