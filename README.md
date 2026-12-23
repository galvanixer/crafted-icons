# Crafted Icons

Crafted Icons is a browser gallery for custom icons used in Notion and other documents. The collection has seven physics designs, one for quantitative research, four icons for administrative work, two for personal projects, and one for a venture.

[Open the live gallery](https://galvanixer.github.io/crafted-icons/).

## Run locally

From the project directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local gallery](http://127.0.0.1:8000/). Pick a category or search for an icon, then choose a colour. Search looks inside the selected category, and the number on each category shows how many of its icons match. Use **Copy PNG** for a transparent image or **Copy SVG** for a base64-encoded SVG data URL in the selected colour and style. The **PNG** and **SVG** buttons download files.

Use **Appearance** to choose **Light**, **Dark**, or **System**. The gallery remembers your choice in the browser.

Use **Palette** to choose **Default**, **Dark2_8**, or **Productivity Pad**. Changing the palette keeps your current icon colour until you choose another. [Julia ColorSchemes catalogue](https://juliagraphics.github.io/ColorSchemes.jl/stable/catalogue/#Dark2_8) · [ColorBrewer palette data](https://colorbrewer2.org/export/colorbrewer.json)

The gallery remembers your palette, icon colour, and PNG size in the browser you use to open it.

Click the star on an icon to save it in this browser. The star beside **All** filters the gallery to your saved icons.

Use the grid icon beside **Appearance** to toggle **Compact view**. It shows each icon, its name, and the **Copy PNG** and **Copy SVG** buttons.

For a Notion page icon, click **Copy SVG**, open the page icon picker’s **Upload** tab, and paste the data URL.

For a custom hex colour, download a PNG and upload it in Notion, or use **Copy PNG** with **Include icon name when copying PNG** turned off.

In **Small (Notion)**, each card also shows a 16 px preview so you can check the icon at row size.

Choose **Small (Notion)** for icons displayed at row size. The QMC Algorithm uses wider worldlines and larger worm endpoints, the Polaron uses fewer and larger dots, the hopping icon uses taller, bolder arcs and a straight chain in place of the lattice wells, the excitonic icon uses larger dots and straight lines in place of its lattice waves, the FT XY Model uses a bold vortex and antivortex, one inside the other, in place of its ring of spins, the quantum mixtures icon uses fewer, larger particles and leaves out the long-range hopping arcs, the Transbose icon uses fewer, larger dots and leaves out the lattice lines and matrix brackets, the quantitative research icon uses a wider graph line and one plain pale area in place of the fading bands, the conference icon uses a larger speaker and leaves out the podium and the slide content, the job search icon uses a bolder magnifying glass and a plain briefcase without the clasp, the learning icon uses larger dots and leaves out the open dots and their lighter links, the referee icon shows only the verdict square and leaves out the manuscript behind it, the administrative tasks icon uses a larger stamp above a single bold line and leaves out the page behind it, the paper a week icon uses a solid page with two lines and leaves out the plot, and the 1 arcsecond icon uses one solid beam and a plain pale arc in place of the fading steps. **Original** has finer detail for larger sizes.

In both QMC styles, imaginary time runs downward and wraps from bottom to top. Ira (annihilation) is the hollow circle and Masha (creation) is the filled circle. The Original style shows the lattice guides and both edges of the imaginary-time strip.

Enable **Include icon name when copying PNG** to add the `crafted-…` name as plain text in the same clipboard item. A text field can read the name, but Notion’s icon picker still shows `image` after pasting the PNG. For a named file upload, choose **Small (Notion)** and click **PNG** to download a file named `crafted-<icon>.png`.

The gallery uses plain HTML, CSS, and JavaScript. Everything you add goes in `icons.js`.

### Add an icon

Add an entry to `icons` with a unique key, category, name, description, and SVG markup in the existing 100 × 100 view box. Use `#5A3FD6` for the parts that should respond to the colour picker.

```js
{
  "key": "travel-claim",
  "category": "admin",
  "name": "Travel Claim",
  "desc": "Shown on the card and used by search.",
  "body": "<!-- SVG markup for the Original style -->",
  "smallBody": "<!-- SVG markup for the Small (Notion) style -->"
}
```

The category is an id from the `categories` list. An icon whose category is not in that list appears under “Other”.

### Add a category

Add a line with an id and a display name to `categories`, at the top of `icons.js`. The gallery shows categories in that order.

```js
const categories = [
  ["science", "Scientific projects"],
  ["admin", "Administrative work"],
  ["personal", "Personal projects"],
  ["venture", "Venture"],
  ["teaching", "Teaching"],
];
```

A category without icons keeps its button, and its heading appears once it has an icon.
