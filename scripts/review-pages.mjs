import { mkdir, writeFile } from "node:fs/promises";
import { loadEnvFile } from "node:process";
import { chromium } from "@playwright/test";

loadEnvFile(".env");
const origin = "http://localhost:3000";
const routes = [
  "/",
  "/jobs",
  "/services",
  "/services/recruitment",
  "/services/manpower-supply",
  "/services/hr-support",
  "/services/payroll-support",
  "/services/pro-services",
  "/industries",
  "/industries/construction",
  "/industries/security",
  "/industries/cleaning-facilities",
  "/industries/transport-logistics",
  "/about",
  "/employers",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/cookies-policy",
  "/policy-library",
  "/register",
  "/sign-in",
  "/forgot-password",
  "/reset-password",
  "/brand-kit",
];
await mkdir("artifacts/pages", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = [];
async function loadImages(page) {
  return page.evaluate(async () => {
    await Promise.all(
      [...document.images].map(async (image) => {
        image.loading = "eager";
        try {
          await image.decode();
        } catch {
          /* Collected below. */
        }
      }),
    );
    return [...document.images]
      .filter((image) => !image.naturalWidth)
      .map((image) => image.getAttribute("src"));
  });
}
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  for (const route of routes) {
    const response = await page.goto(origin + route);
    await page.evaluate(() => document.fonts.ready);
    const brokenImages = await loadImages(page);
    const result = await page.evaluate(() => {
      const main = document.querySelector("main");
      const staticMarks = [...main.querySelectorAll('img[src*="/brand/mark"]')].map((image) =>
        image.getAttribute("src"),
      );
      const recompressedPhotos = [...main.querySelectorAll("img")]
        .map((image) => new URL(image.currentSrc || image.src, location.origin))
        .filter(
          (url) =>
            url.pathname === "/_next/image" &&
            url.searchParams.get("url")?.startsWith("/images/generated/"),
        )
        .map((url) => url.href);
      // biome-ignore lint/performance/useDomNodeTextContent: Review visible copy, excluding scripts and closed disclosures.
      const text = main?.innerText || "";
      const editorialImages = [...main.querySelectorAll("img")]
        .map((image) => {
          const url = new URL(image.currentSrc || image.src, location.origin);
          return url.pathname === "/_next/image" ? url.searchParams.get("url") : url.pathname;
        })
        .filter((src) => src?.startsWith("/images/"));
      const repeatedImages = editorialImages.filter((src, i) => editorialImages.indexOf(src) !== i);
      const missingListCues = [...main.querySelectorAll(".prose li")]
        .filter((element) => {
          const before = getComputedStyle(element, "::before");
          return (
            getComputedStyle(element).listStyleType === "none" &&
            ["none", "normal", '""'].includes(before.content) &&
            before.backgroundImage === "none" &&
            !element.querySelector(":scope > .brand-mark")
          );
        })
        .map((element) => element.textContent.trim());
      const plainTextLinks = [
        ...main.querySelectorAll(
          ".prose a, .reading-copy a, form a, .auth-footnote a, .account-guidance a",
        ),
      ]
        .filter(
          (element) =>
            !element.classList.contains("button") &&
            !element.classList.contains("text-link") &&
            getComputedStyle(element).textDecorationLine === "none" &&
            getComputedStyle(element).boxShadow === "none",
        )
        .map((element) => element.textContent.trim());
      return {
        staticMarks,
        recompressedPhotos,
        missingListCues,
        plainTextLinks,
        editorialImages,
        repeatedImages,
        legacyImages: editorialImages.filter((src) => !src.startsWith("/images/generated/")),
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content || "",
        headings: [...main.querySelectorAll("h1")].map((h) => h.textContent.trim()),
        emDashes: /[\u2013\u2014]/.test(text),
        filler:
          text.match(
            /\b(?:delve|leverage|moreover|furthermore|pivotal|seamless|transformative|revolutionize)\b/gi,
          ) || [],
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    report.push({ route, status: response.status(), brokenImages, ...result });
    if (
      response.status() !== 200 ||
      result.headings.length !== 1 ||
      result.emDashes ||
      result.filler.length ||
      result.repeatedImages.length ||
      result.legacyImages.length ||
      result.staticMarks.length ||
      result.recompressedPhotos.length ||
      result.missingListCues.length ||
      result.plainTextLinks.length ||
      brokenImages.length ||
      result.overflow
    )
      throw new Error(
        `Page review failed: ${route} ${JSON.stringify({ brokenImages, repeated: result.repeatedImages, legacy: result.legacyImages })}`,
      );
    if (
      [
        "/",
        "/services",
        "/services/recruitment",
        "/about",
        "/contact",
        "/policy-library",
        "/cookies-policy",
        "/register",
        "/brand-kit",
        "/terms",
        "/privacy",
        "/industries/transport-logistics",
      ].includes(route)
    ) {
      await page.screenshot({
        path: `artifacts/pages/${route.replaceAll("/", "-") || "home"}-desktop.png`,
        fullPage: true,
      });
    }
  }
  for (const width of [320, 375, 768]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/jobs",
      "/services",
      "/services/recruitment",
      "/contact",
      "/policy-library",
      "/cookies-policy",
      "/register",
      "/brand-kit",
      "/terms",
      "/privacy",
      "/industries/transport-logistics",
    ]) {
      await page.goto(origin + route);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
        throw new Error(`Horizontal overflow: ${width}px ${route}`);
      if (width === 375) await loadImages(page);
      if (width === 375)
        await page.screenshot({
          path: `artifacts/pages/${route.replaceAll("/", "-") || "home"}-mobile.png`,
          fullPage: true,
        });
    }
  }
  const login = await page.request.post(`${origin}/api/auth/sign-in/email`, {
    headers: { origin },
    data: { email: process.env.INITIAL_ADMIN_EMAIL, password: process.env.INITIAL_ADMIN_PASSWORD },
  });
  if (!login.ok()) throw new Error("Administrator review login failed.");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${origin}/policy-library`);
  const draftLinks = await page
    .locator('a[href^="/policy-library/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  for (const route of draftLinks) {
    const response = await page.goto(origin + route);
    const brokenImages = await loadImages(page);
    // biome-ignore lint/performance/useDomNodeTextContent: Review the words a reader can see.
    const text = await page.locator("main").innerText();
    if (
      response.status() !== 200 ||
      brokenImages.length ||
      /[\u2013\u2014]/.test(text) ||
      !(await page.locator('meta[name="robots"]').getAttribute("content"))?.includes("noindex")
    )
      throw new Error(`Draft review failed: ${route}`);
    report.push({ route, status: response.status(), draft: true, title: await page.title() });
  }
  await page.goto(`${origin}/policy-library`);
  await page
    .locator(".policy-accordions details")
    .first()
    .evaluate((el) => {
      el.open = true;
    });
  await page.screenshot({
    path: "artifacts/pages/policy-library-team-preview-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 900 });
  await page.screenshot({
    path: "artifacts/pages/policy-library-team-preview-mobile.png",
    fullPage: true,
  });
  await writeFile("artifacts/pages/content-review.json", JSON.stringify(report, null, 2));
  console.log(
    `Reviewed ${routes.length} public/account pages and ${draftLinks.length} policy drafts. Checked mobile widths 320, 375 and 768.`,
  );
} finally {
  await browser.close();
}
