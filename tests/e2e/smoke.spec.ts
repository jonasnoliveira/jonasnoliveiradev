import { expect, test } from "@playwright/test";

test.describe("home", () => {
  test("renders Portuguese on the server", async ({ page }) => {
    await page.goto("/pt");
    await expect(page).toHaveTitle(/Engenheiro de Software Full Stack/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Sistemas que cortam custo",
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
    ).toHaveAttribute("href", "https://www.jonasdev.com.br/en");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.jonasdev.com.br/pt",
    );
  });

  test("renders English on the server", async ({ page }) => {
    await page.goto("/en");
    await expect(page).toHaveTitle(/Full Stack Software Engineer/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Systems that cut costs",
    );
  });

  test("redirects / to a locale based on Accept-Language", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      locale: "en-US",
      extraHTTPHeaders: { "accept-language": "en-US,en;q=0.9" },
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await context.close();
  });

  test("locale redirect is temporary so a device language change is honoured", async ({
    request,
  }) => {
    const res = await request.get("/", {
      maxRedirects: 0,
      headers: { "accept-language": "pt-BR" },
    });
    expect(res.status()).toBe(307);
    expect(res.headers()["vary"]).toContain("Accept-Language");
  });

  for (const scheme of ["light", "dark"] as const) {
    test(`theme follows the device (${scheme})`, async ({ browser }) => {
      const context = await browser.newContext({ colorScheme: scheme });
      const page = await context.newPage();
      await page.goto("/pt");
      await expect(page.locator("html")).toHaveClass(new RegExp(scheme));
      await context.close();
    });
  }

  test("anchor navigation reaches each section", async ({ page, isMobile }) => {
    await page.goto("/pt");
    for (const [label, id] of [
      ["Projetos", "projects"],
      ["Experiência", "experience"],
      ["Contato", "contact"],
    ] as const) {
      if (isMobile)
        await page.getByRole("button", { name: "Abrir menu" }).click();
      await page
        .getByRole("navigation", { name: "Navegação principal" })
        .getByRole("link", { name: label })
        .first()
        .click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test("language switch keeps the current section", async ({ page }) => {
    await page.goto("/pt#projects");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en#projects$/);
    await expect(
      page.getByRole("heading", { name: "Case studies in production" }),
    ).toBeVisible();
  });
});

test.describe("cv", () => {
  for (const [path, heading] of [
    ["/pt/cv", "Resultados em destaque"],
    ["/en/cv", "Key results"],
  ] as const) {
    test(`${path} loads`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("heading", { level: 1, name: "Jonas Oliveira" }),
      ).toBeVisible();
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    });
  }

  test("old /cv link redirects", async ({ page }) => {
    await page.goto("/cv");
    await expect(page).toHaveURL(/\/(pt|en)\/cv$/);
  });
});

test.describe("contact form", () => {
  test("shows validation errors and does not submit", async ({ page }) => {
    await page.goto("/pt#contact");
    const form = page.getByTestId("contact-form");
    await form.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(form.getByText("Informe seu nome")).toBeVisible();
    await expect(form.getByText("Informe um e-mail válido.")).toBeVisible();
    await expect(form.getByLabel("Nome")).toHaveAttribute(
      "aria-invalid",
      "true",
    );

    await form.getByLabel("E-mail").fill("not-an-email");
    await form.getByLabel("E-mail").blur();
    await expect(form.getByText("Informe um e-mail válido.")).toBeVisible();
  });
});

test.describe("seo files", () => {
  test("robots and sitemap", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain(
      "Sitemap: https://www.jonasdev.com.br/sitemap.xml",
    );
    const sitemap = await request.get("/sitemap.xml");
    const xml = await sitemap.text();
    expect(xml).toContain("https://www.jonasdev.com.br/en/cv");
    expect(xml).toContain('hreflang="pt-BR"');
  });
});

test.describe("preview versions", () => {
  const headings = {
    editorial: {
      pt: "Sistemas que cortam custo",
      en: "Systems that cut costs",
    },
    blueprint: {
      pt: "Sistemas que cortam custo",
      en: "Systems that cut costs",
    },
    case: { pt: "Por que contratar o Jonas", en: "Why hire Jonas" },
    keynote: { pt: "Eu transformo", en: "I turn" },
  } as const;
  for (const version of [
    "editorial",
    "blueprint",
    "case",
    "keynote",
  ] as const) {
    for (const locale of ["pt", "en"] as const) {
      test(`/${locale}/v/${version} renders, is not indexed and links the other versions`, async ({
        page,
      }) => {
        await page.goto(`/${locale}/v/${version}`);
        await expect(page.getByRole("heading", { level: 1 })).toContainText(
          headings[version][locale],
        );
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
          "content",
          /noindex/,
        );
        const versions = page.getByRole("navigation", {
          name: locale === "pt" ? "Versões do portfólio" : "Portfolio versions",
        });
        await expect(versions.getByRole("link")).toHaveCount(5);
        await expect(versions.locator('[aria-current="page"]')).toHaveAttribute(
          "href",
          `/${locale}/v/${version}`,
        );
        const email = page
          .getByRole("link", { name: "jonasnoliveirabr@gmail.com" })
          .first();
        await email.scrollIntoViewIfNeeded();
        await expect(email).toBeVisible();
      });
    }
  }
});
