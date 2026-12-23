const { execFileSync } = require("node:child_process");
const { mkdirSync, writeFileSync } = require("node:fs");
const { dirname, resolve } = require("node:path");
const { hostedImagePath, icons, presets, renderIconSvg } = require("../icons.js");

for (const style of ["original", "small"]) {
  for (const [, colour] of presets) {
    for (const icon of icons) {
      const svg = renderIconSvg(icon, style, 280, colour) + "\n";
      const png = execFileSync("rsvg-convert", [], { input: svg });
      for (const [format, data] of [["svg", svg], ["png", png]]) {
        const file = resolve(__dirname, "..", hostedImagePath(icon, style, colour, format));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, data);
      }
    }
  }
}
