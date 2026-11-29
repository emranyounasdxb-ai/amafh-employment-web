import { mkdir, writeFile } from "node:fs/promises";
import type { Page } from "@playwright/test";

const reports: unknown[] = [];
// Optional visual coverage uses the same isolated, automatically removed fixtures.
export async function reviewUI(page: Page, name: string) {
  if (process.env.AMAFH_UI_AUDIT !== "1") return;
  await mkdir("artifacts/workspaces", { recursive: true });
  const original = page.viewportSize();
  const issues: {
    width: number;
    overflow: boolean;
    brokenImages: (string | null)[];
    offPageControls: string[];
  }[] = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const report = await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map(async (image) => {
          image.loading = "eager";
          try {
            await image.decode();
          } catch {
            /* Reported below. */
          }
        }),
      );
      const main = document.querySelector("main")!;
      const visible = (element: Element) => !!element.getClientRects().length;
      const controls = [
        ...main.querySelectorAll("input:not([type=hidden]), textarea, button, [role=combobox]"),
      ].filter(visible);
      return {
        route: location.pathname,
        inputMethod: document.documentElement.dataset.inputMethod,
        focusedTag: document.activeElement?.tagName,
        focusedClass: document.activeElement?.className,
        width: innerWidth,
        overflow: document.documentElement.scrollWidth > innerWidth,
        brokenImages: [...main.querySelectorAll("img")]
          .filter((image) => !image.naturalWidth)
          .map((image) => image.getAttribute("src")),
        offPageControls: controls
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.left < 0 || rect.right > innerWidth + 1;
          })
          .map(
            (element) =>
              element.getAttribute("name") || element.getAttribute("aria-label") || element.tagName,
          ),
        headings: [...main.querySelectorAll("h1,h2,h3")].filter(visible).map((element) => ({
          text: element.textContent?.trim(),
          family: getComputedStyle(element).fontFamily,
        })),
      };
    });
    reports.push({ name, ...report });
    if (report.overflow || report.brokenImages.length || report.offPageControls.length)
      issues.push(report);
    await writeFile("artifacts/workspaces/ui-review.json", JSON.stringify(reports, null, 2));
    if (width !== 320)
      await page.screenshot({ path: `artifacts/workspaces/${name}-${width}.png`, fullPage: true });
  }
  if (original) await page.setViewportSize(original);
  if (issues.length) throw new Error(`UI review failed for ${name}: ${JSON.stringify(issues)}`);
}
