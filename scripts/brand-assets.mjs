import { readFile, writeFile } from "node:fs/promises";

// Preserve every supplied pixel. SVG viewBoxes frame the transparent canvas;
// this deliberately does not trace, recolour, redraw or alter the brand artwork.
for (const [file, box, title] of [
  ["logo-light", "1062 2641 4105 1387", "AMAFH Employment"],
  ["logo-dark", "1062 2641 4105 1387", "AMAFH Employment"],
  ["mark", "1347 1488 3551 3551", "AMAFH brand mark"],
]) {
  const png = (await readFile(`public/brand/${file}.png`)).toString("base64");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img"><title>${title}</title><image width="6250" height="6250" href="data:image/png;base64,${png}"/></svg>`;
  await writeFile(`public/brand/${file}.svg`, svg);
  if (file === "mark") await writeFile("src/app/icon.svg", svg);
}
console.log("Brand SVG frames created from the unchanged supplied PNGs.");
