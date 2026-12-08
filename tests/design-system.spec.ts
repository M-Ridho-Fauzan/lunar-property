import { expect, test } from "@playwright/test";

import { siteConfig } from "../lib/site-config";

test("the homepage and catalog use the shared public site settings", async ({ page }) => {
  await page.goto(siteConfig.routes.home);
  await expect(page.locator("html")).toHaveAttribute("lang", siteConfig.language);
  await expect(page).toHaveTitle(`${siteConfig.name} | Apartment stays`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", siteConfig.description);
  const brand = page.getByRole("banner").getByRole("link", { name: siteConfig.name });
  await expect(brand).toHaveAttribute("href", siteConfig.routes.home);
  await expect(brand.getByRole("img", { name: siteConfig.name })).toBeVisible();
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("sizes", "180x180");
  await expect(page.getByRole("contentinfo")).toContainText(siteConfig.name);

  if (process.env.LUNAR_TEST_PRODUCTION !== "1") {
    const catalog = page.getByRole("link", { name: "Explore apartments" });
    await expect(catalog).toHaveAttribute("href", siteConfig.routes.apartments);
    await catalog.click();
    await expect(page).toHaveTitle(`Apartment catalog | ${siteConfig.name}`);
  }
});

test("dark is the default and a keyboard-selected light theme persists", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveClass(/\bdark\b/);

  const skip = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await skip.click({ trial: true });
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const theme = page.getByRole("button", { name: "Light theme" });
  await expect(theme).toHaveAttribute("aria-pressed", "false");
  await theme.focus();
  await page.keyboard.press("Space");
  await expect(root).toHaveClass(/\blight\b/);
  await expect(theme).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(root).toHaveClass(/\blight\b/);
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await theme.press("Space");
  await expect(root).toHaveClass(/\bdark\b/);
});

test("the static landing and catalog keep their content and links with JavaScript disabled", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".hero-art")).toHaveCSS("opacity", "1");
    if (process.env.LUNAR_TEST_PRODUCTION !== "1") {
      await page.getByRole("link", { name: "Explore apartments" }).click();
      await expect(page).toHaveURL(/\/apartemen$/);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator(".offering a")).toHaveAttribute(
        "href",
        "/apartemen/sample-apartment",
      );
      await page.locator(".offering a").click();
      await page.getByRole("link", { name: "Preview inquiry" }).click();
      await expect(page.locator(".unit-inquiry noscript p")).toBeVisible();
      await expect(page.locator(".unit-inquiry form")).toBeHidden();
    }
  } finally {
    await context.close();
  }
});

test("motion follows the visitor preference and keeps the hero artwork stationary", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".hero-copy h1")).toHaveCSS(
    "animation-name",
    "editorial-arrival",
  );
  await expect(page.locator(".hero-art")).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero-copy h1")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".hero-copy p")).toHaveCSS("animation-delay", "0s");
  await expect(page.locator(".theme-control")).toHaveCSS(
    "transition-duration",
    /^0s(, 0s)*$/,
  );
});
