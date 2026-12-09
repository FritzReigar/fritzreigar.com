import { expect, type Page, test } from '@playwright/test';

// Las fichas de Trabajo (tanda 2.5) y, al final, las de Proyectos (2.6). La primera pantalla de
// Missphone enseña lo de plan/spec-visual.md § 7, medido en el lienzo, con el mismo margen de 24 px
// que la portada; la vitrina es la única imagen que no espera al scroll (spec § 6.1); y las parejas
// de «Antes y después» llevan la flecha de tinta alternando su forma, salvo la del móvil (§ 2.2).
const MARGIN = 24;

type Edges = [top: number, bottom: number];

const edgesOf = async (page: Page, selector: string): Promise<Edges> => {
  const box = await page.locator(selector).boundingBox();
  if (!box) throw new Error(`${selector} no se pinta`);
  return [Math.round(box.y), Math.round(box.y + box.height)];
};

const near = (measured: number, expected: number, what: string) =>
  expect(Math.abs(measured - expected), `${what} en ${measured}`).toBeLessThanOrEqual(MARGIN);

test('Missphone: la primera pantalla enseña el título, la entradilla, los enlaces y la vitrina', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/trabajo/missphone');
  await page.evaluate(() => document.fonts.ready);

  const title = await edgesOf(page, '.case-hero h1');
  const lede = await edgesOf(page, '.case-hero .lede');
  const links = await edgesOf(page, '.case-hero__links');
  const showcase = await edgesOf(page, '.case-showcase');
  const viewport = page.viewportSize()?.height ?? 0;

  if (info.project.name === 'movil') {
    // 390 × 844: el título (150-220), la entradilla y los dos enlaces (hasta 609) y la vitrina
    // desde 641. Spec § 7 da 641-835, medido con la captura del móvil aún a su lado; oculta (spec
    // § 6.2, nota al pie), la de escritorio pasa de 258 a 326 px de ancho y la vitrina acaba en
    // 877, igual que en la captura del lienzo (Desvíos de la 2.5): asoma y casi cabe entera.
    near(title[0], 150, 'el título, arriba');
    near(title[1], 220, 'el título, abajo');
    near(links[1], 609, 'los enlaces, abajo');
    near(showcase[0], 641, 'la vitrina, arriba');
    near(showcase[1], 877, 'la vitrina, abajo');
    expect(showcase[0], 'la vitrina asoma en la primera pantalla').toBeLessThan(viewport);
  } else {
    // 1440 × 900: el título (145-403), la entradilla y los enlaces (457-586) y el arranque de la
    // vitrina (642-).
    near(title[0], 145, 'el título, arriba');
    near(title[1], 403, 'el título, abajo');
    near(lede[0], 457, 'la entradilla, arriba');
    near(links[0], 457, 'los enlaces, arriba');
    expect(Math.max(lede[1], links[1])).toBeLessThanOrEqual(586 + MARGIN);
    near(showcase[0], 642, 'la vitrina, arriba');
  }
  expect(links[1], 'la acción principal cabe en la primera pantalla').toBeLessThanOrEqual(viewport);
});

for (const path of ['/trabajo/missphone', '/trabajo/limpiezas-artemisa']) {
  test(`${path}: solo la captura de escritorio de la vitrina va sin loading="lazy"`, async ({
    page,
  }) => {
    await page.goto(path);
    const notLazy = await page
      .locator('main img')
      .evaluateAll((imgs) =>
        imgs
          .filter((img) => img.getAttribute('loading') !== 'lazy')
          .map((img) =>
            img.closest('.case-showcase__desktop') ? 'vitrina' : img.getAttribute('src'),
          ),
      );
    expect(notLazy).toEqual(['vitrina']);
    await expect(page.locator('.case-showcase img[fetchpriority]')).toHaveCount(0);
  });
}

test('Missphone: tres parejas, con la flecha alternando su forma salvo en la del móvil', async ({
  page,
}, info) => {
  await page.goto('/trabajo/missphone');
  const pairs = page.locator('.pair');
  await expect(pairs).toHaveCount(3);
  const shapes = await pairs.evaluateAll((items) =>
    items.map((pair) => {
      const ink = pair.querySelector('.ink');
      return ink ? ([...ink.classList].find((name) => name.startsWith('ink--arrow')) ?? '?') : '-';
    }),
  );
  expect(shapes).toEqual(['ink--arrow-up', '-', 'ink--arrow-down']);

  // «Antes» en tinta y «Después» en cobalto.
  const first = pairs.first();
  const colors = await first
    .locator('figcaption strong')
    .evaluateAll((labels) => labels.map((label) => getComputedStyle(label).color));
  expect(colors[0]).not.toEqual(colors[1]);

  // A 35rem o menos (el proyecto movil, a 390) no hay flecha.
  const visible = await first.locator('.ink').isVisible();
  expect(visible).toBe(info.project.name !== 'movil');
});

test('Limpiezas Artemisa: «Qué se hizo» en siete filas (cinco con captura), cinco cifras y tres capas', async ({
  page,
}) => {
  await page.goto('/trabajo/limpiezas-artemisa');
  await expect(page.locator('.feature-rows > li')).toHaveCount(7);
  await expect(page.locator('.feature-rows img')).toHaveCount(5);
  await expect(page.locator('.figure-list > li')).toHaveCount(5);
  await expect(page.locator('.layer-stack__layers > li')).toHaveCount(3);
  await expect(page.locator('.case-closing h2')).toHaveCount(2);
});

// Las fichas de Proyectos (tanda 2.6). La primera pantalla de Snugtone, de spec § 7: a 390, la
// descarga (380-428), el enlace al código y casi toda la vitrina (504-868); a 1440, el título
// (145-403), la entradilla y los enlaces (457-548) y la vitrina desde 604.
test('Snugtone: la primera pantalla enseña la descarga, el código y la vitrina', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos/snugtone');
  await page.evaluate(() => document.fonts.ready);

  const showcase = await edgesOf(page, '.case-showcase');
  const viewport = page.viewportSize()?.height ?? 0;

  if (info.project.name === 'movil') {
    const download = await edgesOf(page, '.case-hero__links .button');
    near(download[0], 380, 'la descarga, arriba');
    near(download[1], 428, 'la descarga, abajo');
    near(showcase[0], 504, 'la vitrina, arriba');
    near(showcase[1], 868, 'la vitrina, abajo');
  } else {
    const title = await edgesOf(page, '.case-hero h1');
    const lede = await edgesOf(page, '.case-hero .lede');
    const links = await edgesOf(page, '.case-hero__links');
    near(title[0], 145, 'el título, arriba');
    near(title[1], 403, 'el título, abajo');
    near(lede[0], 457, 'la entradilla, arriba');
    near(links[0], 457, 'los enlaces, arriba');
    expect(Math.max(lede[1], links[1])).toBeLessThanOrEqual(548 + MARGIN);
    near(showcase[0], 604, 'la vitrina, arriba');
  }
  expect(showcase[0], 'la vitrina asoma en la primera pantalla').toBeLessThan(viewport);
});

test('Snugtone: la vitrina lleva una sola captura y la nota de las capturas de pie', async ({
  page,
}) => {
  await page.goto('/proyectos/snugtone');
  const showcase = page.locator('.case-showcase');
  await expect(showcase).toHaveClass(/case-showcase--single/);
  await expect(showcase.locator('img')).toHaveCount(1);
  await expect(showcase.locator('figcaption')).toContainText('Todo lo que sale en las capturas');
});

for (const path of ['/proyectos/snugtone', '/proyectos/snugport']) {
  test(`${path}: solo la vitrina va sin loading="lazy"`, async ({ page }) => {
    await page.goto(path);
    const notLazy = await page
      .locator('main img')
      .evaluateAll((imgs) =>
        imgs
          .filter((img) => img.getAttribute('loading') !== 'lazy')
          .map((img) =>
            img.closest('.case-showcase__desktop') ? 'vitrina' : img.getAttribute('src'),
          ),
      );
    expect(notLazy).toEqual(['vitrina']);
    await expect(page.locator('.case-showcase img[fetchpriority]')).toHaveCount(0);
  });
}

test('Snugtone: cinco filas (cuatro con captura), cinco cifras, tres capas y dos columnas de cierre', async ({
  page,
}) => {
  await page.goto('/proyectos/snugtone');
  const rows = page.locator('.feature-rows > li');
  await expect(rows).toHaveCount(5);
  const withShot = await rows.evaluateAll((items) =>
    items.map((row) => !!row.querySelector('img')),
  );
  expect(withShot).toEqual([true, true, true, true, false]);

  const figures = page.locator('.figure-list > li .figure-list__num');
  await expect(figures).toHaveText(['0,48 s', '230 MB', '664', '0', '9503']);

  const layers = page.locator('.layer-stack__layers > li');
  await expect(layers).toHaveCount(3);
  await expect(layers.locator('strong')).toHaveText(['Interfaz', 'Cáscara', 'Núcleo']);
  await expect(page.locator('.layer-stack__layers > li.layer-stack__core')).toHaveCount(1);
  await expect(page.locator('.layer-stack__layers > li').last()).toHaveClass(/layer-stack__core/);

  await expect(page.locator('.case-closing h2')).toHaveText(['Con qué', 'Descargar']);
  await expect(page.locator('.case-closing a.button')).toHaveAttribute(
    'href',
    'https://github.com/FritzReigar/snugtone/releases',
  );
});

test('Snugport: vitrina, cita, cinco filas (cuatro con captura), cinco cifras, capas y cierre de dos', async ({
  page,
}) => {
  await page.goto('/proyectos/snugport');
  await expect(page.locator('.case-hero h1')).toHaveText('Snugport');
  await expect(page.locator('.case-hero__links .button')).toHaveText('Probar la app ↗');
  await expect(page.locator('.case-showcase img')).toHaveCount(2);
  const rows = page.locator('.feature-rows > li');
  await expect(page.locator('.pull-quote')).toHaveCount(1);
  await expect(rows).toHaveCount(5);
  const withShot = await rows.evaluateAll((items) =>
    items.map((row) => !!row.querySelector('img')),
  );
  expect(withShot).toEqual([true, true, true, true, false]);
  await expect(page.locator('.figure-list > li')).toHaveCount(5);
  await expect(page.locator('.layer-stack__layers > li')).toHaveCount(3);
  await expect(page.locator('.case-closing h2')).toHaveText(['Con qué', 'Probarlo']);
});

test('Missphone: «Lo que tiene ahora», tres filas con captura', async ({ page }) => {
  await page.goto('/trabajo/missphone');
  await expect(page.locator('.feature-rows > li')).toHaveCount(3);
  await expect(page.locator('.feature-rows img')).toHaveCount(3);
});

// Las capturas que se amplían (Shot con `zoom`, Lightbox.astro y main.ts).
test('una captura se amplía al pulsarla y, al cerrar, el foco vuelve a ella', async ({ page }) => {
  await page.goto('/proyectos/snugport');
  const dialog = page.getByRole('dialog', { name: 'Captura ampliada' });
  const links = page.locator('.feature-rows a[data-zoom]');
  await expect(dialog).toBeHidden();

  await links.first().click();
  await expect(dialog).toBeVisible();
  const image = dialog.locator('img');
  await expect(image).toHaveAttribute('alt', /.+/);
  await expect
    .poll(() => image.evaluate((img) => (img as HTMLImageElement).naturalWidth))
    .toBeGreaterThanOrEqual(1000);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(links.first()).toBeFocused();

  await links.nth(1).click();
  await expect(dialog.locator('img')).toHaveCount(1);
  await dialog.getByRole('button', { name: 'Cerrar' }).click();
  await expect(dialog).toBeHidden();
});

test('en inglés, las capturas de Snugport son las de la interfaz en inglés', async ({ page }) => {
  const hrefs = async (path: string) => {
    await page.goto(path);
    return page
      .locator('a[data-zoom]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  };
  const es = await hrefs('/proyectos/snugport');
  const en = await hrefs('/en/projects/snugport');
  expect(en).toHaveLength(es.length);
  expect(en.filter((href) => es.includes(href))).toEqual([]);
});
