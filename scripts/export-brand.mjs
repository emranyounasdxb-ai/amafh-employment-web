import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

// Render the SVG brand documents at web/app sizes. Original PNG artwork remains
// untouched in public/brand; Chromium performs ordinary document rasterisation.
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [name, width, height] of [
    ["logo-light", 600, 203],
    ["logo-dark", 600, 203],
    ["mark", 512, 512],
  ]) {
    const svg = await readFile(`public/brand/${name}.svg`, "utf8");
    await page.setViewportSize({ width, height });
    await page.setContent(
      `<html><body style="margin:0;background:transparent"><div style="width:${width}px;height:${height}px">${svg}</div></body></html>`,
    );
    await page.locator("svg image").evaluate(async (el) => {
      const image = new Image();
      image.src = el.getAttribute("href");
      await image.decode();
    });
    await page.screenshot({ path: `public/brand/${name}-web.png`, omitBackground: true });
    const png = await readFile(`public/brand/${name}-web.png`);
    await writeFile(
      `public/brand/${name}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img"><title>AMAFH Employment</title><image width="${width}" height="${height}" href="data:image/png;base64,${png.toString("base64")}"/></svg>`,
    );
  }
  const mark = (await readFile("public/brand/mark-web.png")).toString("base64");
  for (const size of [32, 48, 180, 192]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<html><body style="margin:0;background:transparent"><img width="${size}" height="${size}" src="data:image/png;base64,${mark}" /></body></html>`,
    );
    await page.locator("img").evaluate((el) => el.decode());
    await page.screenshot({ path: `public/brand/icon-${size}.png`, omitBackground: true });
  }
  const icon = await readFile("public/brand/icon-48.png");
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 48;
  header[7] = 48;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(icon.length, 14);
  header.writeUInt32LE(22, 18);
  await writeFile("src/app/favicon.ico", Buffer.concat([header, icon]));
  await writeFile("src/app/apple-icon.png", await readFile("public/brand/icon-180.png"));
  await writeFile("src/app/icon.svg", await readFile("public/brand/mark.svg"));
} finally {
  await browser.close();
}
console.log("Web logos, favicon and app icons exported from the supplied artwork.");
