import { expect, test } from "@playwright/test";

test("brand marks drift automatically without hover and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.mouse.move(0, 0);
  await page.goto("/services/pro-services");
  const mark = page.locator(".page-art-mark");
  await expect(mark).toHaveAttribute("data-brand-visible", "true");
  const position = () =>
    mark.evaluate((element) => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(element, "::before").transform);
      return { x: matrix.m41, y: matrix.m42 };
    });
  const initial = await position();
  await expect
    .poll(
      async () => {
        const current = await position();
        return Math.hypot(current.x - initial.x, current.y - initial.y);
      },
      { timeout: 8000, intervals: [300, 500, 500] },
    )
    .toBeGreaterThan(3);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-brand-motion", "reduced");
  expect(await position()).toEqual({ x: 0, y: 0 });
});

test("pointer input stays clean while keyboard navigation keeps a visible focus", async ({
  page,
}) => {
  await page.goto("/");
  const search = page.locator('input[name="q"]');
  await search.click();
  await expect(search).toBeFocused();
  expect(await search.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("none");
  await search.fill("Coordinator");
  expect(await search.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("none");
  await page.keyboard.press("Tab");
  const keyboardOutline = await page.evaluate(
    () => getComputedStyle(document.activeElement!).outlineWidth,
  );
  expect(Number.parseFloat(keyboardOutline)).toBeGreaterThan(0);
});

test("photo badges and standalone brand marks all share automatic motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator('main img[src*="/brand/mark"]')).toHaveCount(0);
  for (const selector of [
    ".story-stamp .brand-mark",
    ".service-visual-mark.brand-mark",
    ".preview-top .brand-mark",
  ]) {
    const mark = page.locator(selector);
    await mark.scrollIntoViewIfNeeded();
    await expect(mark).toHaveAttribute("data-brand-visible", "true");
    expect(
      await mark.evaluate((element) => getComputedStyle(element, "::before").animationPlayState),
    ).toBe("running");
  }
  for (const [route, selector] of [
    ["/jobs", ".empty-brand-mark"],
    ["/brand-kit", ".kit-brand-mark"],
  ]) {
    await page.goto(route);
    const mark = page.locator(selector);
    await mark.scrollIntoViewIfNeeded();
    await expect(mark).toHaveAttribute("data-brand-visible", "true");
  }
});

test("tall photo cards receive the full source image", async ({ page }) => {
  for (const width of [862, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const photo = page.locator(".service-visual > img");
    await photo.scrollIntoViewIfNeeded();
    const image = await photo.evaluate(async (element) => {
      const image = element as HTMLImageElement;
      await image.decode();
      return { source: new URL(image.currentSrc).pathname, width: image.naturalWidth };
    });
    expect(image.source).toBe("/images/generated/team-v2.webp");
    expect(image.width).toBeGreaterThanOrEqual(1536);
  }
});

test("long pages have spaced sections, working navigation and paired type", async ({ page }) => {
  for (const route of ["/terms", "/privacy", "/cookies-policy"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() => ({
      heading: getComputedStyle(document.querySelector("h1")!).fontFamily,
      body: getComputedStyle(document.body).fontFamily,
    }));
    expect(fonts.heading).not.toBe(fonts.body);
    const nav = page.getByRole("navigation", { name: "On this page", exact: true });
    await expect(nav).toBeVisible();
    await nav.getByRole("link").nth(1).click();
    await expect(page).toHaveURL(/#reading-section-2$/);
    await expect(page.locator("#reading-section-2")).toBeInViewport();
    await page.setViewportSize({ width: 375, height: 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.setViewportSize({ width: 1440, height: 900 });
  }
});

test("slideshow can advance, pause and be used with reduced motion", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(0, 0);
  await expect(page.locator("h1")).toContainText("Good work.");
  await expect(page.locator("h1")).toContainText("Your people.", { timeout: 12000 });
  await page.getByRole("button", { name: "Pause slideshow", exact: true }).click();
  await expect(page.getByRole("button", { name: "Play slideshow", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(page.locator("h1")).toContainText("More to hiring.");
  await page.getByRole("button", { name: "Previous slide", exact: true }).click();
  await expect(page.locator("h1")).toContainText("Your people.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.locator(".heading-mask > span").first();
  await expect(heading).toBeVisible();
  expect(await heading.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  await page.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(page.locator("h1")).toContainText("Your people.");
});

test("themed filters support keyboard input, submission and clearing", async ({ page }) => {
  await page.goto("/jobs");
  const workplace = page.getByRole("combobox", { name: "Workplace", exact: true });
  await workplace.focus();
  await workplace.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(workplace).toContainText("Hybrid");
  await page.getByRole("button", { name: "Update results", exact: true }).click();
  await expect(page).toHaveURL(/workplace=Hybrid/);
  await expect(workplace).toContainText("Hybrid");
  await page.getByRole("link", { name: "Clear filters", exact: true }).click();
  await expect(page).toHaveURL("/jobs");
  await expect(workplace).toContainText("All workplaces");
  await page.setViewportSize({ width: 320, height: 812 });
  await workplace.click();
  const bounds = await page.getByRole("listbox").boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
  await page.keyboard.press("Escape");
  await expect(workplace).toBeFocused();
});

test("scroll reveals expose useful content and the industry carousel moves", async ({ page }) => {
  await page.goto("/");
  const story = page.getByRole("heading", {
    name: "And a new beginning behind every hire.",
    exact: false,
  });
  await story.scrollIntoViewIfNeeded();
  await expect(story).toBeVisible();
  const rail = page.locator(".sector-rail");
  await rail.scrollIntoViewIfNeeded();
  const before = await rail.evaluate((element) => element.scrollLeft);
  await page.getByRole("button", { name: "Next industries", exact: true }).click();
  await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Find jobs", exact: true })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
