# Crafted Icons

Crafted Icons is a browser gallery for custom icons used in Notion and other documents. The initial collection preserves the six original physics designs.

[Open the live gallery](https://galvanixer.github.io/crafted-icons/).

## Run locally

From the project directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local gallery](http://127.0.0.1:8000/). Search an icon and choose a colour. Use **Copy PNG** for a transparent image or **Copy SVG markup** for the SVG source. Browsers that support SVG images on the clipboard also receive the vector image. The **PNG** and **SVG** buttons download files.

For a Notion page icon, choose a preset colour and click **Copy PNG URL**. In Notion, click the page icon or **Add icon**, open **Upload**, and paste the link. The hosted PNG is transparent, 280 × 280 pixels, and uses the selected **Original** or **Small (Notion)** style.

To save the icon as a workspace emoji, check **Add to workspace emoji library**, click **Copy emoji name** on the same gallery card, and paste the name into Notion’s **Emoji name** field before saving.

For a custom hex colour, download a PNG and upload it in Notion, or use **Copy PNG** with **Include icon name when copying PNG** turned off.

Choose **Small (Notion)** for icons displayed at row size. The QMC Algorithm uses wider worldlines and larger worm endpoints, the Polaron uses fewer and larger dots, and the hopping arcs are taller. **Original** exports the source artwork.

In both QMC styles, imaginary time runs downward and wraps from bottom to top. Ira (annihilation) is the hollow circle and Masha (creation) is the filled circle. The Original style shows the lattice guides and both edges of the imaginary-time strip.

Enable **Include icon name when copying PNG** to add the `crafted-…` name as plain text in the same clipboard item. A text field can read the name, but Notion’s icon picker still shows `image` after pasting the PNG. For a named file upload, choose **Small (Notion)** and click **PNG** to download a file named `crafted-<icon>.png`.

The gallery uses plain HTML, CSS, and JavaScript. Add new designs to `icons.js` with a unique key, name, description, and SVG markup in the existing 100 × 100 view box. Use `#5A3FD6` for the parts that should respond to the colour picker.

After changing the icons, styles, or colour presets, use Node.js and `rsvg-convert` from librsvg to run `node scripts/export-hosted-icons.cjs`. Commit the updated files in `png/` and `svg/` so GitHub Pages serves the corresponding URLs.
