const defaultColour = "#5A3FD6";
const palettes = {
  default: [
    ["Arcsecond Violet", defaultColour],
    ["Black", "#202939"],
    ["Grey", "#787774"],
    ["Blue", "#337EA9"],
    ["Green", "#448361"],
    ["Red", "#D44C47"],
    ["Amber", "#CB912F"],
    ["White", "#FFFFFF"],
  ],
  dark2_8: [
    ["Teal", "#1B9E77"],
    ["Orange", "#D95F02"],
    ["Purple", "#7570B3"],
    ["Magenta", "#E7298A"],
    ["Yellow-green", "#66A61E"],
    ["Golden yellow", "#E6AB02"],
    ["Ochre", "#A6761D"],
    ["Dark grey", "#666666"],
  ],
  productivity_pad: [
    ["Pink", "#F31E5A"],
    ["Orange", "#FCA311"],
    ["Purple", "#C67DFE"],
    ["Green", "#7CB518"],
    ["Cyan", "#05A1BB"],
    ["Off-white", "#F3F3F3"],
  ],
};

// Shown in the gallery in this order. Each icon's "category" is one of these ids.
const categories = [
  ["science", "Scientific projects"],
  ["admin", "Administrative work"],
  ["personal", "Personal projects"],
  ["venture", "Venture"],
];

const icons = [
  {
    "key": "lrbhqm-counterflow",
    "category": "science",
    "name": "LRBHQM — Long-Range Quantum Mixtures",
    "desc": "Two-component counterflow: parallel chains and opposing currents.",
    // Both styles: one species filled and flowing right, the other open and flowing left. The lower row is the upper one turned by half a turn.
    // Original adds a near and a far hop to each row, the far one thinner and lighter.
    "body": [0, 180].map(angle => `<g transform="rotate(${angle} 50 50)">` +
        '<path d="M12.5 31 A24 29 0 0 1 59.5 31" fill="none" stroke="#5A3FD6" stroke-width="2.8" opacity=".6"/>' +
        '<path d="M12.8 31 A12 17 0 0 1 35.2 31" fill="none" stroke="#5A3FD6" stroke-width="4.6"/>' +
        '<path d="M19 37 H29 M43 37 H53 M67 37 H82" fill="none" stroke="#5A3FD6" stroke-width="5"/>' +
        '<path d="M79 27 L94 37 L79 47 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="2.4" stroke-linejoin="round"/>' +
        `<g fill="${angle ? "none" : "#5A3FD6"}" stroke="#5A3FD6" stroke-width="4.6">` +
        '<circle cx="12" cy="37" r="5.7"/><circle cx="36" cy="37" r="5.7"/><circle cx="60" cy="37" r="5.7"/></g></g>').join(""),
    "smallBody": '<path d="M16 27 H78 M72.5 73 H61.5 M38.5 73 H22" fill="none" stroke="#5A3FD6" stroke-width="8"/>' +
      '<path d="M75 11 L96 27 L75 43 Z M25 57 L4 73 L25 89 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/>' +
      '<g fill="#5A3FD6"><circle cx="16" cy="27" r="13"/><circle cx="50" cy="27" r="13"/></g>' +
      '<g fill="none" stroke="#5A3FD6" stroke-width="7.5"><circle cx="50" cy="73" r="9.25"/><circle cx="84" cy="73" r="9.25"/></g>'
  },
  {
    "key": "ft-xy-spin-vortex",
    "category": "science",
    "name": "FT XY Model",
    "desc": "A clockwise vortex inside an anticlockwise antivortex, around one core.",
    // Both styles: a clockwise vortex inside a wider anticlockwise antivortex, around one core.
    // Original draws the outer circulation as eight spins; Small draws it as one arrow.
    "body": '<circle cx="50" cy="50" r="6" fill="#5A3FD6"/>' +
      '<path d="M48.43 67.93 A18 18 0 1 1 66.31 42.39" fill="none" stroke="#5A3FD6" stroke-width="4.8"/>' +
      '<path d="M59.8 45.01 L67.82 52.51 L72.28 38.65 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="50" r="28.5" fill="none" stroke="#5A3FD6" stroke-width="2" stroke-dasharray="2.2 3.77" opacity=".55"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(angle => `<g transform="rotate(${angle} 50 50)">` +
        '<path d="M58.5 10.5 H47.5" fill="none" stroke="#5A3FD6" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M48.5 4.9 L39.5 10.5 L48.5 16.1 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/></g>').join(""),
    "smallBody": '<circle cx="50" cy="50" r="7.5" fill="#5A3FD6"/>' +
      '<path d="M48.26 69.92 A20 20 0 1 1 67.14 39.7" fill="none" stroke="#5A3FD6" stroke-width="7.5"/>' +
      '<path d="M58.81 44.28 L69.7 53.46 L74.74 33.93 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/>' +
      '<g opacity=".65"><path d="M13.84 64.61 A39 39 0 1 0 21.95 22.91" fill="none" stroke="#5A3FD6" stroke-width="8.5"/>' +
      '<path d="M29.85 29.14 L13.6 36.01 L15.96 14.75 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/></g>'
  },
  {
    "key": "bh-power-law-hopping",
    "category": "science",
    "name": "Bose-Hubbard PL Hopping",
    "desc": "A one-dimensional lattice with nonlocal hopping arcs.",
    // Both styles: hops from the first site get thinner and lighter with distance. Each far arc stops where the nearer one begins, so tints never overlap.
    // Original seats the atoms in a cosine lattice potential.
    "body": '<path d="M2 57.68 C6.37 57.68 9.63 72.68 14 72.68 S21.63 57.68 26 57.68 S33.63 72.68 38 72.68 S45.63 57.68 50 57.68 S57.63 72.68 62 72.68 S69.63 57.68 74 57.68 S81.63 72.68 86 72.68 S93.63 57.68 98 57.68" fill="none" stroke="#5A3FD6" stroke-width="2.1" stroke-linecap="round" opacity=".55"/>' +
      '<g fill="#5A3FD6"><path d="M13.66 54.03 A37.67 37.67 0 0 1 87.67 63.93 H84.33 A34.33 34.33 0 0 0 25.06 40.35 A26.15 27.15 0 0 0 13.66 54.03 Z" opacity=".7"/>' +
      '<path d="M13.96 53.26 A26.15 27.15 0 0 1 64.15 63.93 H59.85 A21.85 22.85 0 0 0 23.46 46.87 A15.3 17.3 0 0 0 13.96 53.26 Z" opacity=".85"/>' +
      '<path d="M10.7 63.93 A15.3 17.3 0 0 1 41.3 63.93 H34.7 A8.7 10.7 0 0 0 17.3 63.93 Z"/>' +
      '<circle cx="14" cy="61.73" r="5.4"/><circle cx="38" cy="63.93" r="4.4"/><circle cx="62" cy="63.93" r="4.4"/><circle cx="86" cy="63.93" r="4.4"/></g>',
    "smallBody": '<g fill="#5A3FD6">' +
      '<path d="M10.44 60.09 A41.8 57.23 0 0 1 92.81 73.83 H86.56 A35.55 50.98 0 0 0 26.13 37.43 A29.49 39.84 0 0 0 10.44 60.09 Z" opacity=".8"/>' +
      '<path d="M9.69 63.24 A29.49 39.84 0 0 1 67.62 73.83 H60.2 A22.07 32.42 0 0 0 22.1 51.53 A17.58 22.66 0 0 0 9.69 63.24 Z" opacity=".9"/>' +
      '<circle cx="12.34" cy="73.83" r="8.59"/><circle cx="38.12" cy="73.83" r="6.64"/><circle cx="63.91" cy="73.83" r="6.64"/><circle cx="89.69" cy="73.83" r="6.64"/></g>' +
      '<g fill="none" stroke="#5A3FD6"><path d="M12.34 73.83 H89.69" stroke-width="3.91"/>' +
      '<path d="M12.34 73.83 A12.89 17.97 0 0 1 38.12 73.83" stroke-width="9.38"/></g>'
  },
  {
    "key": "excitonic-bh-indirect-exciton",
    "category": "science",
    "name": "Excitonic Bose Hubbard Model",
    "desc": "Electron and hole on separate layers, linked as an indirect exciton.",
    // Both styles: each upright pair is one dipolar exciton, electron filled and hole open, across two quantum wells.
    // Original draws each well as a lattice wave; Small draws it as a line.
    "body": '<path d="M2 11 C7.66 11 12.4 18.56 17.41 23.88 M34.59 23.88 C39.6 18.56 44.34 11 50 11 C55.66 11 60.4 18.56 65.41 23.88 M82.59 23.88 C87.6 18.56 92.34 11 98 11 M2 89 C7.66 89 12.4 81.44 17.41 76.12 M34.59 76.12 C39.6 81.44 44.34 89 50 89 C55.66 89 60.4 81.44 65.41 76.12 M82.59 76.12 C87.6 81.44 92.34 89 98 89" fill="none" stroke="#5A3FD6" stroke-width="2.8" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M26 29 V61.5 M74 29 V61.5" fill="none" stroke="#5A3FD6" stroke-width="4.4"/>' +
      '<g fill="#5A3FD6"><circle cx="26" cy="29" r="10"/><circle cx="74" cy="29" r="10"/></g>' +
      '<g fill="none" stroke="#5A3FD6" stroke-width="5"><circle cx="26" cy="71" r="7.5"/><circle cx="74" cy="71" r="7.5"/></g>',
    "smallBody": '<path d="M4 23 H96 M4 77 H15 M39 77 H61 M85 77 H96" fill="none" stroke="#5A3FD6" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M27 30 V63 M73 30 V63" fill="none" stroke="#5A3FD6" stroke-width="8"/>' +
      '<g fill="#5A3FD6"><circle cx="27" cy="23" r="16"/><circle cx="73" cy="23" r="16"/></g>' +
      '<g fill="none" stroke="#5A3FD6" stroke-width="8.5"><circle cx="27" cy="77" r="11.75"/><circle cx="73" cy="77" r="11.75"/></g>'
  },
  {
    "key": "polaron-dressing-cloud",
    "category": "science",
    "name": "Polaron Paper",
    "desc": "A central impurity surrounded by a schematic dressing cloud.",
    "body": "<circle cx=\"50\" cy=\"50\" r=\"9\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"50\" r=\"23\" stroke=\"#5A3FD6\" stroke-width=\"3.6\" stroke-dasharray=\"3 5\" fill=\"none\"/><circle cx=\"86.00\" cy=\"50.00\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"79.12\" cy=\"71.16\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"61.12\" cy=\"84.24\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"38.88\" cy=\"84.24\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"20.88\" cy=\"71.16\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"14.00\" cy=\"50.00\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"20.88\" cy=\"28.84\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"38.88\" cy=\"15.76\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"61.12\" cy=\"15.76\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"79.12\" cy=\"28.84\" r=\"3.4\" fill=\"#5A3FD6\"/>",
    "smallBody": "<circle cx=\"50\" cy=\"50\" r=\"12\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"50\" r=\"24\" stroke=\"#5A3FD6\" stroke-width=\"4.8\" stroke-dasharray=\"6.3 6.3\" fill=\"none\"/><g fill=\"#5A3FD6\"><circle cx=\"89\" cy=\"50\" r=\"5\"/><circle cx=\"78\" cy=\"78\" r=\"5\"/><circle cx=\"50\" cy=\"89\" r=\"5\"/><circle cx=\"22\" cy=\"78\" r=\"5\"/><circle cx=\"11\" cy=\"50\" r=\"5\"/><circle cx=\"22\" cy=\"22\" r=\"5\"/><circle cx=\"50\" cy=\"11\" r=\"5\"/><circle cx=\"78\" cy=\"22\" r=\"5\"/></g>"
  },
  {
    "key": "qmc-worm-worldlines",
    "category": "science",
    "name": "QMC Algorithm",
    "desc": "Imaginary-time worldlines with open worm endpoints; a schematic configuration.",
    // Both styles match the worldlines' lattice sites across the imaginary-time seam.
    "body": '<g fill="none" stroke="#5A3FD6">' +
      '<path d="M7 10 H93 M7 90 H93" stroke-width="1.5" stroke-dasharray="3 2" opacity=".42"/>' +
      '<path d="M14 14 V86 M38 14 V18 M38 36 V86 M62 14 V86 M86 14 V86" stroke-width="1.5" stroke-dasharray="1 3" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M86 10 V32 H62 V50 H38 V68 H14 V90 M14 10 V27 H31.5 M86 90 V73 H62" stroke-width="4.8" stroke-linejoin="round"/>' +
      '<circle cx="38" cy="27" r="6.5" stroke-width="3"/></g>' +
      '<circle cx="62" cy="73" r="8" fill="#5A3FD6"/>',
    "smallBody": '<path d="M90 6 V30 H64 V50 H36 V70 H10 V94 M10 6 V24 H28 M90 94 V76 H64" fill="none" stroke="#5A3FD6" stroke-width="9" stroke-linejoin="round"/>' +
      '<circle cx="36" cy="24" r="8.75" fill="none" stroke="#5A3FD6" stroke-width="5.5"/>' +
      '<circle cx="64" cy="76" r="11.5" fill="#5A3FD6"/>'
  },
  {
    "key": "transbose-attention",
    "category": "science",
    "name": "Transbose",
    "desc": "An attention matrix between lattice sites: bosonic lattice models studied with transformers.",
    // Both styles: each dot is the attention between two lattice sites, largest on the diagonal and shrinking with distance.
    // Original has five sites instead of four, joined by light lattice lines, inside matrix brackets.
    "body": '<path d="' + [18, 34, 50, 66, 82].map(p => `M18 ${p} H82 M${p} 18 V82`).join(" ") + '" fill="none" stroke="#5A3FD6" stroke-width="2" opacity=".4"/>' +
      '<path d="M13 4.5 H4.5 V95.5 H13 M87 4.5 H95.5 V95.5 H87" fill="none" stroke="#5A3FD6" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g fill="#5A3FD6">' + [18, 34, 50, 66, 82].map((y, row, sites) =>
        sites.map((x, column) => `<circle cx="${x}" cy="${y}" r="${[7.4, 5.6, 4.2, 3.1, 2.3][Math.abs(row - column)]}"/>`).join("")).join("") + '</g>',
    "smallBody": '<g fill="#5A3FD6">' + [14, 38, 62, 86].map((y, row, sites) =>
        sites.map((x, column) => `<circle cx="${x}" cy="${y}" r="${[11.4, 8.5, 6.3, 4.7][Math.abs(row - column)]}"/>`).join("")).join("") + '</g>'
  },
  {
    "key": "quant-research",
    "category": "science",
    "name": "Quantitative Research",
    "desc": "A rising graph line through a disc: price data and its spread, for quantitative research in finance.",
    // Both styles: a zigzag price path cuts a disc into a dark lower part and a pale upper part.
    // Original splits the pale part into bands that follow the path and fade away from it; Small has a wider path.
    "body": '<path d="M25.74 48.38 L40.67 64.2 L41.81 64.97 L43.16 65.2 L44.49 64.83 L45.54 63.95 L66.32 36.84 L74.74 45.26 L75.75 45.95 L76.95 46.2 L78.15 45.98 L79.19 45.33 L92.63 32.71 A46 46 0 1 1 6.36 64.53 Z" fill="#5A3FD6"/>' +
      '<path d="M77.07 38.54 L68.26 29.74 L67.13 29 L66.04 28.84 L66 28.8 L65.97 28.83 L65.79 28.81 L64.49 29.18 L63.46 30.05 L42.75 57.07 L28.33 41.8 L27.35 41.1 L26.19 40.81 L26.03 40.83 L26 40.8 L25.96 40.84 L25 40.96 L23.95 41.54 L4.64 57.64 A46 46 0 0 1 4.42 43.78 L26 25.8 L43 43.8 L66 13.8 L77 24.8 L83.61 18.59 A46 46 0 0 1 89.67 26.71 Z" fill="#5A3FD6" opacity=".6"/>' +
      '<path d="M77 21.8 L66 10.8 L43 40.8 L26 22.8 L5.04 40.26 A46 46 0 0 1 27.8 9.71 L43 25.8 L59.03 4.89 A46 46 0 0 1 82.08 17.03 Z" fill="#5A3FD6" opacity=".38"/>' +
      '<path d="M43 22.8 L29.7 8.72 A46 46 0 0 1 57 4.54 Z" fill="#5A3FD6" opacity=".2"/>',
    "smallBody": '<path d="M77.1 36.59 L69.25 28.75 L67.62 27.69 L65.7 27.41 L63.83 27.94 L62.35 29.2 L42.64 54.91 L29.34 40.84 L27.95 39.83 L26.27 39.41 L24.56 39.63 L23.06 40.47 L4.4 56.02 A46 46 0 0 1 88.92 25.49 Z" fill="#5A3FD6" opacity=".45"/>' +
      '<path d="M25.62 50.3 L39.66 65.16 L41.29 66.27 L43.24 66.59 L45.14 66.07 L46.65 64.8 L66.46 38.96 L73.75 46.25 L75.21 47.24 L76.93 47.6 L78.66 47.29 L80.15 46.35 L93.17 34.12 A46 46 0 0 1 6.85 65.94 Z" fill="#5A3FD6"/>'
  },
  {
    "key": "conference-meeting",
    "category": "admin",
    "name": "Conferences and Meetings",
    "desc": "A speaker in front of a screen, with people watching.",
    // Both styles: a speaker in front of a screen, facing three people.
    // Original adds a podium, slide content and the audience's shoulders.
    "body": '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round"><path d="M30 51 H7 V6 H93 V51 H70" stroke-width="4.8"/>' +
      '<path d="M17 17 H33 M17 25 H29 M17 33 H33 M66 30 C70 30 70 17 75 17 S80 30 84 30" stroke-width="3" opacity=".55"/></g>' +
      '<g fill="#5A3FD6"><circle cx="50" cy="24.5" r="8.6"/><path d="M37 39 H63 L59.5 58 H40.5 Z" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="18" cy="74.5" r="7"/><circle cx="50" cy="74.5" r="7"/><circle cx="82" cy="74.5" r="7"/>' +
      '<path d="M5.5 92 A12.5 8 0 0 1 30.5 92 Z M37.5 92 A12.5 8 0 0 1 62.5 92 Z M69.5 92 A12.5 8 0 0 1 94.5 92 Z"/></g>',
    "smallBody": '<path d="M25 55 H9 V9 H91 V55 H75" fill="none" stroke="#5A3FD6" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g fill="#5A3FD6"><circle cx="50" cy="39" r="13"/><path d="M30 67.5 A20 12.5 0 0 1 70 67.5 Z"/>' +
      '<circle cx="16" cy="86" r="10.5"/><circle cx="50" cy="86" r="10.5"/><circle cx="84" cy="86" r="10.5"/></g>'
  },
  {
    "key": "job-search",
    "category": "admin",
    "name": "Job Search",
    "desc": "A briefcase inside a magnifying glass.",
    // Both styles: a briefcase inside a magnifying glass.
    // Original adds a seam and clasp, a glint on the lens, and a shaped handle.
    "body": '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round"><circle cx="42" cy="42" r="36" stroke-width="4.8"/>' +
      '<path d="M68.5 68.5 L74.5 74.5" stroke-width="4.8"/><path d="M76 76 L91 91" stroke-width="9.5"/>' +
      '<path d="M13.9 34.5 A29.1 29.1 0 0 1 34.5 13.9" stroke-width="3" opacity=".55"/><path d="M34 34 V25 H50 V34" stroke-width="4.4"/></g>' +
      '<g fill="#5A3FD6"><path d="M24.5 33 H59.5 A3.5 3.5 0 0 1 63 36.5 V45.6 H47 V43 H37 V45.6 H21 V36.5 A3.5 3.5 0 0 1 24.5 33 Z M21 48.4 H37 V51 H47 V48.4 H63 V56.5 A3.5 3.5 0 0 1 59.5 60 H24.5 A3.5 3.5 0 0 1 21 56.5 Z"/>' +
      '<rect x="39.6" y="44.4" width="4.8" height="5.2" rx="1.2"/></g>',
    "smallBody": '<circle cx="42" cy="42" r="34.5" fill="none" stroke="#5A3FD6" stroke-width="8.5"/>' +
      '<path d="M69 69 L91 91" fill="none" stroke="#5A3FD6" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M33 33 V23.5 H51 V33" fill="none" stroke="#5A3FD6" stroke-width="6" stroke-linejoin="round"/>' +
      '<rect x="19.5" y="31.5" width="45" height="28" rx="5" fill="#5A3FD6"/>'
  },
  {
    "key": "referee-work",
    "category": "admin",
    "name": "Referee Work",
    "desc": "A check mark and a cross in one square: a referee’s verdict on a paper (peer review).",
    // Both styles: a square split corner to corner, with a check in the filled half and a cross in the open half.
    // Original puts the same square, scaled down, in front of a manuscript.
    "body": '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round"><path d="M31 82 H13 A6 6 0 0 1 7 76 V13 A6 6 0 0 1 13 7 H50 L69 26 V31" stroke-width="4.8"/>' +
      '<path d="M50 7 V26 H69" stroke-width="4"/><path d="M18 23 H38 M18 34 H52 M18 45 H29 M18 56 H29 M18 67 H29" stroke-width="3.4" opacity=".55"/></g>' +
      '<g transform="translate(35.6 35.6) scale(.62)"><path d="M16 7.5 H84 A8.5 8.5 0 0 1 92.5 16 V84 A8.5 8.5 0 0 1 84 92.5 H16 A8.5 8.5 0 0 1 7.5 84 V16 A8.5 8.5 0 0 1 16 7.5 Z" fill="none" stroke="#5A3FD6" stroke-width="7"/>' +
      '<path d="M91.5 8.5 L84 4 H16 A12 12 0 0 0 4 16 V84 L8.5 91.5 Z M22.11 28.31 A4.4 4.4 0 0 0 15.89 34.53 L25.61 44.25 A4.4 4.4 0 0 0 31.83 44.25 L49.11 26.97 A4.4 4.4 0 0 0 42.89 20.75 L28.72 34.92 Z" fill="#5A3FD6" fill-rule="evenodd"/>' +
      '<path d="M57 57 L78 78 M78 57 L57 78" fill="none" stroke="#5A3FD6" stroke-width="8.8" stroke-linecap="round"/></g>',
    "smallBody": '<path d="M16 7.5 H84 A8.5 8.5 0 0 1 92.5 16 V84 A8.5 8.5 0 0 1 84 92.5 H16 A8.5 8.5 0 0 1 7.5 84 V16 A8.5 8.5 0 0 1 16 7.5 Z" fill="none" stroke="#5A3FD6" stroke-width="7"/>' +
      '<path d="M91.5 8.5 L84 4 H16 A12 12 0 0 0 4 16 V84 L8.5 91.5 Z M22.11 28.31 A4.4 4.4 0 0 0 15.89 34.53 L25.61 44.25 A4.4 4.4 0 0 0 31.83 44.25 L49.11 26.97 A4.4 4.4 0 0 0 42.89 20.75 L28.72 34.92 Z" fill="#5A3FD6" fill-rule="evenodd"/>' +
      '<path d="M57 57 L78 78 M78 57 L57 78" fill="none" stroke="#5A3FD6" stroke-width="8.8" stroke-linecap="round"/>'
  },
  {
    "key": "admin-tasks",
    "category": "admin",
    "name": "Administrative Tasks",
    "desc": "A rubber stamp over a page, for administrative tasks such as passports, visas, flights and other paperwork.",
    // Both styles: a rubber stamp above what it stamps.
    // Original puts the stamp over a page with two lines of text; Small has a single bold line.
    "body": '<g transform="translate(18 -1) scale(.64)"><path d="M50 4 A19 19 0 0 1 66.5 32.5 C61 41 60 44 60 48 H40 C40 44 39 41 33.5 32.5 A19 19 0 0 1 50 4 Z M38.2 24.5 A2.1 2.1 0 0 0 42.4 24 A8 8 0 0 1 49 15.2 A2.1 2.1 0 0 0 48.4 11 A12.2 12.2 0 0 0 38.2 24.5 Z" fill="#5A3FD6" fill-rule="evenodd"/>' +
      '<path d="M20 52.5 H80 A10 10 0 0 1 90 62.5 V72 H10 V62.5 A10 10 0 0 1 20 52.5 Z" fill="#5A3FD6" fill-rule="evenodd"/>' +
      '<path d="M14 76.5 H86 V80 A3 3 0 0 1 83 83 H17 A3 3 0 0 1 14 80 Z" fill="#5A3FD6" fill-rule="evenodd"/></g>' +
      '<path d="M14 40 H12 A6 6 0 0 0 6 46 V90 A6 6 0 0 0 12 96 H88 A6 6 0 0 0 94 90 V46 A6 6 0 0 0 88 40 H86" fill="none" stroke="#5A3FD6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M24 67.5 H76 M24 81 H76" fill="none" stroke="#5A3FD6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>',
    "smallBody": '<path d="M50 4 A19 19 0 0 1 66.5 32.5 C61 41 60 45 60 52 H80 A10 10 0 0 1 90 62 V74 H10 V62 A10 10 0 0 1 20 52 H40 C40 45 39 41 33.5 32.5 A19 19 0 0 1 50 4 Z" fill="#5A3FD6" fill-rule="evenodd"/>' +
      '<path d="M14.5 90 H85.5" fill="none" stroke="#5A3FD6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    "key": "general-learning",
    "category": "personal",
    "name": "General Learning",
    "desc": "A head with connected dots inside, for learning something new.",
    // Both styles: a head in profile with three connected dots inside.
    // Original adds three open dots on lighter links: what is being learned, joining what is known.
    "body": '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M29 94 V77 C16 69 6 57 6 42 C6 21 24 5 45 5 C67 5 81 20 82 40 L93 58 H82 V70 A8 8 0 0 1 74 78 H63 V94" stroke-width="4.8"/>' +
      '<path d="M44.5 19.5 L63.55 52.5 H25.45 Z" stroke-width="4"/>' +
      '<path d="M58.18 27.4 L51.6 23.6 M63.55 36.7 V44.3 M49.87 60.4 L56.45 56.6 M39.13 60.4 L32.55 56.6 M25.45 36.7 V44.3 M30.82 27.4 L37.4 23.6" stroke-width="2.6" opacity=".6"/>' +
      '<g stroke-width="2.8"><circle cx="63.55" cy="30.5" r="3.7"/><circle cx="44.5" cy="63.5" r="3.7"/><circle cx="25.45" cy="30.5" r="3.7"/></g></g>' +
      '<g fill="#5A3FD6"><circle cx="44.5" cy="19.5" r="6.3"/><circle cx="63.55" cy="52.5" r="6.3"/><circle cx="25.45" cy="52.5" r="6.3"/></g>',
    "smallBody": '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M29 93 V77 C16 69 8 57 8 43 C8 22 25 7 46 7 C67 7 81 21 82 40 L92 57 H82 V69 A8 8 0 0 1 74 77 H63 V93" stroke-width="8"/>' +
      '<path d="M31 50 L45 27 L60 50 Z" stroke-width="5"/></g>' +
      '<g fill="#5A3FD6"><circle cx="31" cy="50" r="8.5"/><circle cx="45" cy="27" r="8.5"/><circle cx="60" cy="50" r="8.5"/></g>'
  },
  {
    "key": "paper-a-week",
    "category": "personal",
    "name": "Paper a Week",
    "desc": "A paper on a wheel of seven slices, one for each day: reading one paper a week.",
    // Both styles: seven slices for the days, each darker than the last, clockwise from the top, behind a paper.
    // Original draws the paper in outline, with a folded corner, a title, text and a small plot.
    "body": '<g fill="#5A3FD6"><path d="M51.1 21.2 L51.1 2.51 A47.5 47.5 0 0 1 86.44 19.53 L69.68 32.9 L57.99 21.2 Z" opacity=".22"/>' +
      '<path d="M71.25 34.46 L87.81 21.25 A47.5 47.5 0 0 1 96.54 59.49 L71.8 53.85 L71.8 35.01 Z" opacity=".33"/>' +
      '<path d="M71.8 56.1 L96.05 61.64 A47.5 47.5 0 0 1 71.6 92.31 L64.97 78.54 L65.28 78.5 L67.4 77.62 L69.22 76.22 L70.62 74.4 L71.5 72.28 L71.8 70 Z" opacity=".45"/>' +
      '<path d="M62.65 78.8 L69.61 93.26 A47.5 47.5 0 0 1 30.39 93.26 L37.35 78.8 Z" opacity=".58"/>' +
      '<path d="M35.03 78.54 L28.4 92.31 A47.5 47.5 0 0 1 3.95 61.64 L28.2 56.1 L28.2 70 L28.5 72.28 L29.38 74.4 L30.78 76.22 L32.6 77.62 L34.72 78.5 Z" opacity=".72"/>' +
      '<path d="M28.2 53.85 L3.46 59.49 A47.5 47.5 0 0 1 12.19 21.25 L28.2 34.02 Z" opacity=".86"/>' +
      '<path d="M28.2 31.21 L13.56 19.53 A47.5 47.5 0 0 1 48.9 2.51 L48.9 21.2 L37 21.2 L34.72 21.5 L32.6 22.38 L30.78 23.78 L29.38 25.6 L28.5 27.72 L28.2 30 Z"/>' +
      '</g>' +
      '<g fill="none" stroke="#5A3FD6" stroke-linecap="round" stroke-linejoin="round"><path d="M37 26 H56 L67 37 V70 A4 4 0 0 1 63 74 H37 A4 4 0 0 1 33 70 V30 A4 4 0 0 1 37 26 Z M56 26 V37 H67" stroke-width="3.6"/>' +
      '<path d="M40 36 H47" stroke-width="3.6"/>' +
      '<path d="M40 44 H60 M40 51 H60" stroke-width="2.6" opacity=".6"/>' +
      '<path d="M40 67 C46 67 45 58 50.0 58 S54 67 60 67" stroke-width="2.8"/>' +
      '</g>',
    "smallBody": '<g fill="#5A3FD6"><path d="M51.6 26 L51.6 3.03 A47 47 0 0 1 85.73 19.46 L65.25 35.8 L55.45 26 Z" opacity=".22"/>' +
      '<path d="M67.52 38.07 L87.72 21.96 A47 47 0 0 1 96.15 58.89 L68.5 52.58 L68.5 39.05 Z" opacity=".33"/>' +
      '<path d="M68.5 55.86 L95.44 62.01 A47 47 0 0 1 71.82 91.63 L63.25 73.83 L63.68 73.78 L65.25 73.13 L66.6 72.1 L67.63 70.75 L68.28 69.18 L68.5 67.5 Z" opacity=".45"/>' +
      '<path d="M59.78 74 L68.94 93.02 A47 47 0 0 1 31.06 93.02 L40.22 74 Z" opacity=".58"/>' +
      '<path d="M36.75 73.83 L28.18 91.63 A47 47 0 0 1 4.56 62.01 L31.5 55.86 L31.5 67.5 L31.72 69.18 L32.37 70.75 L33.4 72.1 L34.75 73.13 L36.32 73.78 Z" opacity=".72"/>' +
      '<path d="M31.5 52.58 L3.85 58.89 A47 47 0 0 1 12.28 21.96 L31.5 37.29 Z" opacity=".86"/>' +
      '<path d="M31.5 33.2 L14.27 19.46 A47 47 0 0 1 48.4 3.03 L48.4 26 L38 26 L36.32 26.22 L34.75 26.87 L33.4 27.9 L32.37 29.25 L31.72 30.82 L31.5 32.5 Z"/>' +
      '</g>' +
      '<path d="M38 29.5 H54 L65 40.5 V67.5 A3 3 0 0 1 62 70.5 H38 A3 3 0 0 1 35 67.5 V32.5 A3 3 0 0 1 38 29.5 Z M41 46.5 H59 V51.5 H41 Z M41 57.5 H59 V62.5 H41 Z" fill="#5A3FD6" fill-rule="evenodd"/>'
  },
  {
    "key": "one-arcsecond",
    "category": "venture",
    "name": "1 Arcsecond",
    "desc": "A narrow angle marking one small piece of an arc: precision.",
    // Both styles: a narrow angle picks out one dark piece of a pale quarter arc, mirrored about the diagonal.
    // Original breaks the arc into steps that fade away from that piece; Small draws the angle as one solid beam.
    "body": '<g fill="none" stroke="#5A3FD6" stroke-width="9"><path d="M43.44 18.79 A80 80 0 0 1 53.74 24.68 M75.32 46.26 A80 80 0 0 1 81.21 56.56" opacity=".55"/>' +
      '<path d="M29.71 13.73 A80 80 0 0 1 40.9 17.64 M82.36 59.1 A80 80 0 0 1 86.27 70.29" opacity=".38"/>' +
      '<path d="M17.36 11.44 A80 80 0 0 1 27 13.05 M86.95 73 A80 80 0 0 1 88.56 82.64" opacity=".24"/>' +
      '<path d="M7.6 11.01 A80 80 0 0 1 14.58 11.19 M88.81 85.42 A80 80 0 0 1 88.99 92.4" opacity=".13"/>' +
      '<path d="M56.02 26.28 A80 80 0 0 1 73.72 43.98" stroke-width="12"/></g>' +
      '<path d="M9 91 L50.4 37.05 A68 68 0 0 1 62.95 49.6 Z" fill="#5A3FD6" opacity=".22"/>' +
      '<path d="M50.4 37.05 L9 91 L62.95 49.6" fill="none" stroke="#5A3FD6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="9" cy="91" r="6" fill="#5A3FD6"/>',
    "smallBody": '<path d="M6.21 11.05 A80 80 0 0 1 53.74 24.68 M75.32 46.26 A80 80 0 0 1 88.95 93.79" fill="none" stroke="#5A3FD6" stroke-width="9" opacity=".4"/>' +
      '<path d="M9 91 L58.67 22.64 A84.5 84.5 0 0 1 77.36 41.33 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="3" stroke-linejoin="round"/>'
  }
];

function renderIconSvg(icon, style, pixels, ink) {
  const body = style === "small"
    ? icon.smallBody ?? icon.body.replaceAll('stroke-width="3.6"', 'stroke-width="5"')
    : icon.body;
  const artwork = body.replaceAll(defaultColour, ink);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixels}" height="${pixels}" viewBox="0 0 100 100">${artwork}</svg>`;
}
