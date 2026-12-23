const defaultColour = "#5A3FD6";
const presets = [
  ["Arcsecond Violet", defaultColour],
  ["Black", "#202939"],
  ["Grey", "#787774"],
  ["Blue", "#337EA9"],
  ["Green", "#448361"],
  ["Red", "#D44C47"],
  ["Amber", "#CB912F"],
  ["White", "#FFFFFF"],
];

const icons = [
  {
    "key": "lrbhqm-counterflow",
    "name": "LRBHQM — Long-Range Quantum Mixtures",
    "desc": "Two-component counterflow: parallel chains and opposing currents.",
    "body": '<path d="M20 27 H29 M43 27 H52 M66 27 H84 M16 73 H34 M48 73 H57 M71 73 H80" fill="none" stroke="#5A3FD6" stroke-width="8"/>' +
      '<path d="M75 13 L96 27 L75 41 Z M25 59 L4 73 L25 87 Z" fill="#5A3FD6" stroke="#5A3FD6" stroke-width="2" stroke-linejoin="round"/>' +
      '<g fill="none" stroke="#5A3FD6" stroke-width="5">' +
      '<circle cx="13" cy="27" r="8"/><circle cx="36" cy="27" r="8"/><circle cx="59" cy="27" r="8"/>' +
      '<circle cx="41" cy="73" r="8"/><circle cx="64" cy="73" r="8"/><circle cx="87" cy="73" r="8"/></g>'
  },
  {
    "key": "ft-xy-spin-vortex",
    "name": "FT XY Model",
    "desc": "Tangential spin orientations around an XY vortex.",
    "body": "<g stroke=\"#5A3FD6\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(23 23) rotate(-45)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(23 50) rotate(270)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(23 77) rotate(225)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(50 23) rotate(0)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"none\"/><g transform=\"translate(50 77) rotate(180)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(77 23) rotate(45)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(77 50) rotate(90)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g><g transform=\"translate(77 77) rotate(135)\"><path d=\"M-9 0 H9 M4 -5 L9 0 L4 5\"/></g></g>"
  },
  {
    "key": "bh-power-law-hopping",
    "name": "Bose-Hubbard PL Hopping",
    "desc": "A one-dimensional lattice with nonlocal hopping arcs.",
    "body": "<g stroke=\"#5A3FD6\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 60 H90 M10 60 Q30 25 50 60 M10 60 Q50 -12 90 60 M50 60 Q70 25 90 60\"/><circle cx=\"10\" cy=\"60\" r=\"3.5\" fill=\"#5A3FD6\"/><circle cx=\"30\" cy=\"60\" r=\"3.5\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"60\" r=\"3.5\" fill=\"#5A3FD6\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" fill=\"#5A3FD6\"/><circle cx=\"90\" cy=\"60\" r=\"3.5\" fill=\"#5A3FD6\"/></g>",
    "smallBody": "<g stroke=\"#5A3FD6\" stroke-width=\"5.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 74 H91 M9 74 Q29.5 24 50 74 M9 74 Q50 -26 91 74 M50 74 Q70.5 24 91 74\"/></g><g fill=\"#5A3FD6\"><circle cx=\"9\" cy=\"74\" r=\"4.8\"/><circle cx=\"29.5\" cy=\"74\" r=\"4.8\"/><circle cx=\"50\" cy=\"74\" r=\"4.8\"/><circle cx=\"70.5\" cy=\"74\" r=\"4.8\"/><circle cx=\"91\" cy=\"74\" r=\"4.8\"/></g>"
  },
  {
    "key": "excitonic-bh-indirect-exciton",
    "name": "Excitonic Bose Hubbard Model",
    "desc": "Electron and hole on separate layers, linked as an indirect exciton.",
    "body": "<g stroke=\"#5A3FD6\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 30 L50 12 L90 30 L50 48 Z M10 69 L50 51 L90 69 L50 87 Z\"/><path d=\"M50 30 V69\" stroke-dasharray=\"3 4\"/><circle cx=\"50\" cy=\"30\" r=\"9\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"69\" r=\"9\" fill=\"#5A3FD6\"/></g><path d=\"M46 30 H54 M46 69 H54 M50 65 V73\" stroke=\"white\" stroke-width=\"2.7\" stroke-linecap=\"round\"/>"
  },
  {
    "key": "polaron-dressing-cloud",
    "name": "Polaron Paper",
    "desc": "A central impurity surrounded by a schematic dressing cloud.",
    "body": "<circle cx=\"50\" cy=\"50\" r=\"9\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"50\" r=\"23\" stroke=\"#5A3FD6\" stroke-width=\"3.6\" stroke-dasharray=\"3 5\" fill=\"none\"/><circle cx=\"86.00\" cy=\"50.00\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"79.12\" cy=\"71.16\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"61.12\" cy=\"84.24\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"38.88\" cy=\"84.24\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"20.88\" cy=\"71.16\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"14.00\" cy=\"50.00\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"20.88\" cy=\"28.84\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"38.88\" cy=\"15.76\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"61.12\" cy=\"15.76\" r=\"3.4\" fill=\"#5A3FD6\"/><circle cx=\"79.12\" cy=\"28.84\" r=\"3.4\" fill=\"#5A3FD6\"/>",
    "smallBody": "<circle cx=\"50\" cy=\"50\" r=\"12\" fill=\"#5A3FD6\"/><circle cx=\"50\" cy=\"50\" r=\"24\" stroke=\"#5A3FD6\" stroke-width=\"4.8\" stroke-dasharray=\"6.3 6.3\" fill=\"none\"/><g fill=\"#5A3FD6\"><circle cx=\"89\" cy=\"50\" r=\"5\"/><circle cx=\"78\" cy=\"78\" r=\"5\"/><circle cx=\"50\" cy=\"89\" r=\"5\"/><circle cx=\"22\" cy=\"78\" r=\"5\"/><circle cx=\"11\" cy=\"50\" r=\"5\"/><circle cx=\"22\" cy=\"22\" r=\"5\"/><circle cx=\"50\" cy=\"11\" r=\"5\"/><circle cx=\"78\" cy=\"22\" r=\"5\"/></g>"
  },
  {
    "key": "qmc-worm-worldlines",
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
  }
];

function renderIconSvg(icon, style, pixels, ink) {
  const body = style === "small"
    ? icon.smallBody ?? icon.body.replaceAll('stroke-width="3.6"', 'stroke-width="5"')
    : icon.body;
  const artwork = body.replaceAll(defaultColour, ink);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixels}" height="${pixels}" viewBox="0 0 100 100">${artwork}</svg>`;
}

function hostedImagePath(icon, style, ink, format) {
  return `${format}/${style}/${ink.slice(1).toLowerCase()}/${icon.key}.${format}`;
}

if (typeof module !== "undefined") {
  module.exports = { hostedImagePath, icons, presets, renderIconSvg };
}
