const { mkdirSync, writeFileSync } = require("node:fs");
const { dirname, resolve } = require("node:path");
const { hostedSvgPath, icons, presets, renderIconSvg } = require("../icons.js");

for (const style of ["original", "small"]) {
  for (const [, colour] of presets) {
    for (const icon of icons) {
      const file = resolve(__dirname, "..", hostedSvgPath(icon, style, colour));
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, renderIconSvg(icon, style, 280, colour) + "\n");
    }
  }
}
