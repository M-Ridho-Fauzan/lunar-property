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

test("the system theme applies until a keyboard-selected light theme overrides it", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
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

test("a delayed hero keeps the complete outgoing theme until a single view crossfade can start", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  const requests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/_next/image") requests.push(url.searchParams.get("url") ?? "");
  });
  await page.goto("/");

  const art = page.locator(".hero-art");
  const root = page.locator("html");
  const light = art.locator('[data-appearance="light"]');
  const dark = art.locator('[data-appearance="dark"]');
  await expect(root).toHaveClass(/\blight\b/);
  await light.locator("img").evaluate((image: HTMLImageElement) => image.decode());
  await expect(dark).toBeHidden();
  const heroSources = await art.locator("img").evaluateAll((images) => images.map((image) =>
    new URL(image.getAttribute("src")!, location.href).searchParams.get("url")
  ));
  expect(heroSources[0]).not.toBe(heroSources[1]);
  expect(requests.filter((source) => heroSources.includes(source))).toEqual([heroSources[1]]);

  const scene = () => page.evaluate(() => {
    const selectors = ["body", ".site-header", ".stay-bar", ".landing-hero", ".hero-copy h1", ".hero-copy em", ".hero-copy p", ".hero-copy .button", ".hero-caption"];
    return selectors.flatMap((selector) => {
      const element = document.querySelector(selector);
      if (!element) return [];
      const style = getComputedStyle(element);
      return [[style.color, style.backgroundColor]];
    });
  });
  const outgoing = await scene();
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      const transition = start(update);
      void transition.ready.then(() => {
        for (const animation of document.getAnimations()) {
          const effect = animation.effect;
          if (!(effect instanceof KeyframeEffect) || !effect.pseudoElement?.startsWith("::view-transition-")) continue;
          animation.pause();
          animation.currentTime = 260;
        }
      });
      return transition;
    };
  });
  let resume = () => {};
  const hold = new Promise<void>((resolve) => { resume = resolve; });
  await page.route((url) => url.pathname === "/_next/image" && url.searchParams.get("url") === heroSources[0], async (route) => {
    await hold;
    await route.continue();
  });
  try {
    await page.emulateMedia({ colorScheme: "dark" });
    await expect.poll(() => requests.filter((source) => source === heroSources[0]).length).toBe(1);
    await expect(root).toHaveAttribute("data-theme", "dark");
    await expect(root).toHaveClass(/\blight\b/);
    await expect(light).toBeVisible();
    await expect(dark).toBeHidden();
    expect(await scene()).toEqual(outgoing);
  } finally {
    resume();
  }
  await page.waitForFunction(() => {
    const paused = document.getAnimations().filter(({ playState, effect }) =>
      playState === "paused" && effect instanceof KeyframeEffect && effect.getTiming().duration === 520
    );
    return ["old", "new"].every((side) => paused.some(({ effect, currentTime }) =>
      effect instanceof KeyframeEffect && effect.pseudoElement === `::view-transition-${side}(root)` && currentTime === 260
    ));
  });
  await expect(root).toHaveClass(/\bdark\b/);
  await expect(light).toBeHidden();
  await expect(dark).toBeVisible();
  expect((await scene()).every((values, index) => values.join() !== outgoing[index].join())).toBe(true);
  const frames = await page.evaluate(() => {
    const snapshots = document.getAnimations().filter(({ effect }) =>
      effect instanceof KeyframeEffect && ["::view-transition-old(root)", "::view-transition-new(root)"].includes(effect.pseudoElement ?? "")
    );
    return [130, 260, 390].map((time) => {
      for (const animation of snapshots) animation.currentTime = time;
      return ["old", "new"].map((side) =>
        Number(getComputedStyle(document.documentElement, `::view-transition-${side}(root)`).opacity)
      );
    });
  });
  expect(frames).toEqual([[0.75, 0.25], [0.5, 0.5], [0.25, 0.75]]);

  await page.evaluate(() => {
    for (const animation of document.getAnimations()) {
      const effect = animation.effect;
      if (effect instanceof KeyframeEffect && effect.pseudoElement?.startsWith("::view-transition-")) animation.finish();
    }
  });
  await expect(root).not.toHaveAttribute("data-theme-transition", "fade");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Light theme" }).click();
  await expect(root).toHaveClass(/\blight\b/);
  await expect(light).toBeVisible();
  await expect(root).not.toHaveAttribute("data-theme-transition", "fade");
});

test("rapid theme requests cancel uncommitted artwork and apply the latest choice after a running fade", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "no-preference" });
  await page.goto("/");
  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: "Light theme" });
  const light = page.locator('.hero-frame[data-appearance="light"]');
  const dark = page.locator('.hero-frame[data-appearance="dark"]');

  let resume = () => {};
  const hold = new Promise<void>((resolve) => { resume = resolve; });
  await page.route((url) => url.pathname === "/_next/image" && !!url.searchParams.get("url")?.includes("hero-light."), async (route) => {
    await hold;
    await route.continue();
  });
  try {
    await toggle.click();
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(light.locator("img")).toHaveAttribute("loading", "eager");
    await toggle.click();
    await expect(root).toHaveAttribute("data-theme", "dark");
  } finally {
    resume();
  }
  await light.locator("img").evaluate((image: HTMLImageElement) => image.decode());
  await expect(root).toHaveClass(/\bdark\b/);
  await expect(light).toBeHidden();

  await toggle.click();
  await expect(root).toHaveClass(/\blight\b/);
  await expect(root).toHaveAttribute("data-theme-transition", "fade");
  await toggle.click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(root).toHaveClass(/\bdark\b/);
  await expect(root).not.toHaveAttribute("data-theme-transition", "fade");
  await expect(dark).toBeVisible();
  await expect(light).toBeHidden();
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
