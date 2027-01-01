import { expect } from '@playwright/test';
import { getLoadedApp, waitForEditorFocus } from '../helpers';
import { test } from '../test-fixtures';

const templates = [
  'JavaScript',
  'TypeScript',
  'React',
  'Angular',
  // 'Preact',
  'Svelte',
  'Solid',
  'Lit',
  'Stencil',
  'MDX',
  'Astro',
  'jQuery',
  'Backbone',
  'Knockout',
  'CoffeeScript',
  'LiveScript',
  'Civet',
  'Clio',
  'Python',
  'Ruby',
  'PHP',
  'Perl',
  'Lua',
  'Fennel',
  'Scheme',
  'Gleam',
  'Tcl',
];

test.describe('Starter Templates from UI', () => {
  test('Blank Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Blank');
    await waitForEditorFocus(app);

    await waitForResultUpdate();
    const resultText = await getResult().innerText('body');

    expect(resultText).toBe('');
  });

  templates.forEach((template) => {
    test(template + ' Starter', async ({ page, getTestUrl, editor }) => {
      await page.goto(getTestUrl());

      const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

      await app.click('[aria-label="Project"]');
      await app.click('text=New');
      await app.click(`text=${template} Starter`);
      await waitForEditorFocus(app);

      await waitForResultUpdate();

      await getResult().click('text=Click me');
      await getResult().click('text=Click me');
      await getResult().click('text=Click me');

      const titleText = await getResult().innerText('h1');
      expect(titleText).toBe(`Hello, ${template}!`);

      // Stencil and other frameworks render asynchronously, so assert with
      // retries rather than reading the counter once.
      await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
    });
  });

  test('ClojureScript (Cherry) Starter', async ({ page, getTestUrl }) => {
    // the cherry template is the old 'ClojureScript' starter: its menu label is
    // 'ClojureScript (Cherry) Starter' and its heading is 'Hello, ClojureScript!',
    // so it does not fit the generic template array above.
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=ClojureScript (Cherry) Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    // the heading is set by the compiled script, and only then is the click
    // handler wired up, so wait for it before clicking
    await expect(getResult().locator('h1')).toHaveText('Hello, ClojureScript!');

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('clojurescript-selfhosted Starter', async ({ page, getTestUrl }) => {
    // the ClojureScript self-hosted compiler is downloaded from the CDN on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=CLJS (self-hosted) Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    // the heading is set by the compiled script, and only then is the click
    // handler wired up, so wait for it before clicking
    await expect(getResult().locator('h1')).toHaveText('Hello, ClojureScript!', {
      timeout: 280_000,
    });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test.skip('React Native Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=React Native Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('text=React Native');
    expect(titleText).toBe('React Native for Web');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Vue 2 Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Vue 2 Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Vue!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Vue Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Vue SFC Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Vue!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Riot.js Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Riot.js Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Riot.js!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Malina.js Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Malina.js Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Malina.js!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Imba Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Imba Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await app.waitForTimeout(500);
    await getResult().click('text=Click me');
    await app.waitForTimeout(500);
    await getResult().click('text=Click me');
    await app.waitForTimeout(500);
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Imba!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('ruby-wasm Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Ruby (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(20_000);

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Ruby!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Pascal Starter', async ({ page, getTestUrl, editor }) => {
    // the ~9 MB compiler is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Pascal Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(30_000);

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Pascal!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('rust-wasm Starter', async ({ page, getTestUrl, editor }) => {
    // the interpreter and the stdlib sysroot are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Rust (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Rust!');
    // Each click triggers an asynchronous run, so the counter is asserted with
    // retries rather than read once.
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('rattle-wasm Starter', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Rattle (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 180_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Rattle!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('scala Starter', async ({ page, getTestUrl }) => {
    // the compiler and the standard library are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Scala Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Scala!');
    // Each click triggers an asynchronous run, so the counter is asserted with
    // retries rather than read once.
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('Kotlin Starter', async ({ page, getTestUrl }) => {
    // the Kotlin compiler image is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Kotlin Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the heading and the click handler are installed by the compiled script
    await expect(getResult().locator('h1')).toHaveText('Hello, Kotlin!', { timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('swift-wasm Starter', async ({ page, getTestUrl }) => {
    // the Swift compiler, the linker and the stdlib sysroot (~70 MB) are downloaded on
    // the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Swift (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the toolchain has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Swift!');
    // Each click triggers an asynchronous run, so the counter is asserted with
    // retries rather than read once.
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('odin-wasm Starter', async ({ page, getTestUrl, editor }) => {
    // the compiler and the standard library (~6 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Odin Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the toolchain has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 180_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Odin!');
    // Each click triggers an asynchronous run, so the counter is asserted with
    // retries rather than read once.
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('ada-wasm Starter', async ({ page, getTestUrl }) => {
    // the HAC Ada compiler (~1.4 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Ada (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Ada!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('c-wasm Starter', async ({ page, getTestUrl }) => {
    // the compiler, linker and sysroot (~29 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=C (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, C!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('cpp-wasm Starter', async ({ page, getTestUrl }) => {
    // the compiler, linker and sysroot (~29 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=C++ (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, C++!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('objc-wasm Starter', async ({ page, getTestUrl }) => {
    // the compiler, linker, sysroot and Objective-C runtime are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Objective-C (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Objective-C!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('nim Starter', async ({ page, getTestUrl }) => {
    // the compiler is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Nim Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the heading is set by the compiled program, and only then is the click handler wired up
    await expect(getResult().locator('h1')).toHaveText('Hello, Nim!', { timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('nim-wasm Starter', async ({ page, getTestUrl }) => {
    // the compiler, linker and sysroot (~29 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Nim (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Nim!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });
  test('janet-wasm Starter', async ({ page, getTestUrl }) => {
    // the interpreter (~0.9 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Janet (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the interpreter has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Janet!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('io Starter', async ({ page, getTestUrl }) => {
    // the Io VM (~1.4 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text="Io Starter"');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the button stays disabled until the VM has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Io!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('self Starter', async ({ page, getTestUrl }) => {
    // the Self interpreter boots its core world on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text="Self Starter"');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the button stays disabled until the interpreter has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Self!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('haskell Starter', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Haskell Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 60_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Haskell!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('elm Starter', async ({ page, getTestUrl }) => {
    // the Elm compiler (ulm.wasm, ~10.6 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Elm Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // nothing is rendered until the compiler is downloaded and the code has run
    await expect(getResult().locator('h1')).toHaveText('Hello, Elm!', { timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('vb-wasm Starter', async ({ page, getTestUrl }) => {
    // the runtime, the Roslyn VB compiler and the reference assemblies (~43 MB)
    // are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=VB.NET (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, VB.NET!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('Blazor (Wasm) Starter', async ({ page, getTestUrl }) => {
    // the .NET runtime, Roslyn and the Razor compiler (~40 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Blazor (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the component renders once the runtime and the Razor compiler have loaded
    await expect(getResult().locator('h1')).toHaveText('Hello, Blazor!', { timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('d3 Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=D3 Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(2_000);

    expect(await getResult().isVisible('svg')).toBe(true);
  });

  test('Phaser Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Phaser Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(2_000);

    expect(await getResult().isVisible('canvas')).toBe(true);
  });

  test('lua-wasm Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Lua (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(3_000);

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Lua!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('php-wasm Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=PHP (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(6_000);

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, PHP!');
  });

  test('Go Starter', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Go Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate({ delay: 4000, timeout: 60_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Golang!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('C++ Starter', async ({ page, getTestUrl }) => {
    test.slow();
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=C++ Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, C++!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('ReScript Starter', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=ReScript Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, ReScript React!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('Reason Starter', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Reason Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, ReasonReact!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('OCaml Starter', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=OCaml Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, OCaml!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('Common Lisp Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Common Lisp Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Common Lisp!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('AssemblyScript Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=AssemblyScript Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, AssemblyScript!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('WebAssembly Text Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=WebAssembly Text Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, WebAssembly Text!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Assembly (Wasm) Starter', async ({ page, getTestUrl }) => {
    // the assembler and the emulator (~5 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Assembly (Wasm) Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtimes have loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Assembly!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('Bootstrap Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Bootstrap Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Bootstrap starter template');
  });

  test('Tailwind CSS Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Tailwind CSS Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const titleText = await getResult().innerText('p');
    expect(titleText).toContain('A template based on Tailwind CSS playground');
  });

  test('Markdown Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Markdown Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Project Title');
  });

  test('SQL Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=SQL Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const resultText = await getResult().innerText('table');
    expect(resultText).toContain('Whatever you do, do it well. – Walt Disney');
  });

  test('PostgreSQL Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=PostgreSQL Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const resultText = await getResult().innerText('table');
    expect(resultText).toContain('Whatever you do, do it well. – Walt Disney');
  });

  test('Prolog Starter', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Prolog Starter');
    await waitForEditorFocus(app);

    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Prolog!');

    const resultText = await getResult().innerText('#result');
    expect(resultText).toBe('X = ali\n');
  });

  test('Blockly Starter', async ({ page, getTestUrl, editor }) => {
    test.skip(editor === 'codejar', 'please fix');

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click(`text=Blockly Starter`);
    await waitForEditorFocus(app);

    await app.waitForTimeout(2000);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe(`Hello, Blockly!`);

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });
});

test.describe('Starter Templates from URL', () => {
  test('Blank Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'blank' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);
    await waitForEditorFocus(app);

    await waitForResultUpdate();
    const resultText = await getResult().innerText('body');

    expect(resultText).toBe('');
  });

  templates.forEach((template) => {
    test(template + ' Starter (in URL)', async ({ page, getTestUrl }) => {
      await page.goto(getTestUrl({ template }));

      const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

      await waitForEditorFocus(app);
      await waitForResultUpdate();

      await getResult().click('text=Click me');
      await getResult().click('text=Click me');
      await getResult().click('text=Click me');

      const titleText = await getResult().innerText('h1');
      expect(titleText).toBe(`Hello, ${template}!`);

      // Stencil and other frameworks render asynchronously, so assert with
      // retries rather than reading the counter once.
      await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
    });
  });

  test('ClojureScript (Cherry) Starter (in URL)', async ({ page, getTestUrl }) => {
    // `clojurescript` is an alias of the cherry template again (the Cherry docs
    // page links ?template=clojurescript), so it must still resolve.
    await page.goto(getTestUrl({ template: 'clojurescript' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the heading is set by the compiled script, and only then is the click
    // handler wired up, so wait for it before clicking
    await expect(getResult().locator('h1')).toHaveText('Hello, ClojureScript!');

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('clojurescript-selfhosted Starter (in URL)', async ({ page, getTestUrl }) => {
    // the ClojureScript self-hosted compiler is downloaded from the CDN on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'clojurescript-selfhosted' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the heading is set by the compiled script, and only then is the click
    // handler wired up, so wait for it before clicking
    await expect(getResult().locator('h1')).toHaveText('Hello, ClojureScript!', {
      timeout: 280_000,
    });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test.skip('React Native Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'react-native' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('text=React Native');
    expect(titleText).toBe('React Native for Web');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Vue 2 Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'vue' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Vue!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Vue Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'vue' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Vue!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Riot.js Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'riot' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Riot.js!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Malina.js Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'malina' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Malina.js!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Imba Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'imba' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Imba!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).not.toBe('You clicked 0 times.');
  });

  test('ruby-wasm Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'ruby-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(20_000);

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Ruby!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('nim Starter (in URL)', async ({ page, getTestUrl }) => {
    // the compiler is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'nim' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the heading is set by the compiled program, and only then is the click handler wired up
    await expect(getResult().locator('h1')).toHaveText('Hello, Nim!', { timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('nim-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    // the compiler, linker and sysroot (~29 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'nim-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Nim!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });
  test('janet-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    // the interpreter (~0.9 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'janet-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the interpreter has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Janet!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('io Starter (in URL)', async ({ page, getTestUrl }) => {
    // the Io VM (~1.4 MB) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'io' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the button stays disabled until the VM has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Io!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('self Starter (in URL)', async ({ page, getTestUrl }) => {
    // the Self interpreter boots its core world on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'self' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the button stays disabled until the interpreter has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Self!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('rattle-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'rattle-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 180_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Rattle!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('haskell Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'haskell' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 60_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Haskell!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('c-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'c-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, C!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('cpp-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'cpp-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, C++!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('objc-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'objc-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the compiler has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Objective-C!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('vb-wasm Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'vb-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtime has loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, VB.NET!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('Blazor (Wasm) Starter (in URL)', async ({ page, getTestUrl }) => {
    // the .NET runtime, Roslyn and the Razor compiler (~40 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'blazor-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the component renders once the runtime and the Razor compiler have loaded
    await expect(getResult().locator('h1')).toHaveText('Hello, Blazor!', { timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('D3 Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'd3' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(2_000);

    expect(await getResult().isVisible('svg')).toBe(true);
  });

  test('Phaser Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'phaser' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(2_000);

    expect(await getResult().isVisible('canvas')).toBe(true);
  });

  test('lua-wasm Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'lua-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(3_000);

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Lua!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('php-wasm Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'php-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();
    await app.waitForTimeout(6_000);

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, PHP!');
  });

  test('Go Starter (in URL)', async ({ page, getTestUrl, editor }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'go' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate({ delay: 4000, timeout: 60_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Golang!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('C++ Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();
    await page.goto(getTestUrl({ template: 'cpp' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, C++!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Common Lisp Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'commonlisp' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Common Lisp!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('AssemblyScript Starter (in URL)', async ({ page, getTestUrl }) => {
    test.slow();

    await page.goto(getTestUrl({ template: 'assemblyscript' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, AssemblyScript!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('WebAssembly Text Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'wat' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, WebAssembly Text!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Assembly (Wasm) Starter (in URL)', async ({ page, getTestUrl }) => {
    // the assembler and the emulator (~5 MB) are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl({ template: 'assembly-wasm' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the counter stays disabled until the runtimes have loaded and run once
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 120_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Assembly!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('ReScript Starter (in URL)', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl({ template: 'rescript' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Rescript React!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('Reason Starter (in URL)', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl({ template: 'rescript' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, ReasonReact!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('OCaml Starter (in URL)', async ({ page, getTestUrl }) => {
    test.fixme();

    await page.goto(getTestUrl({ template: 'rescript' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, OCaml!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times');
  });

  test('Bootstrap Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'bootstrap' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Bootstrap starter template');
  });

  test('Tailwind CSS Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'tailwindcss' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const titleText = await getResult().innerText('p');
    expect(titleText).toContain('A template based on Tailwind CSS playground');
  });

  test('Markdown Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'markdown' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Project Title');
  });

  test('SQL Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'sql' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const resultText = await getResult().innerText('table');
    expect(resultText).toContain('Whatever you do, do it well. – Walt Disney');
  });

  test('PostgreSQL Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'postgresql' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const resultText = await getResult().innerText('table');
    expect(resultText).toContain('Whatever you do, do it well. – Walt Disney');
  });

  test('DuckDB Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'duckdb' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const resultText = await getResult().innerText('table');
    expect(resultText).toContain('Whatever you do, do it well. – Walt Disney');
  });

  test('Prolog Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'prolog' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Prolog!');

    const resultText = await getResult().innerText('#result');
    expect(resultText).toBe('X = ali\n');
  });

  test('Blockly Starter (in URL)', async ({ page, getTestUrl }) => {
    await page.goto(getTestUrl({ template: 'blockly' }));

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.waitForTimeout(2000);
    await waitForResultUpdate();

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    const titleText = await getResult().innerText('h1');
    expect(titleText).toBe('Hello, Blockly!');

    const counterText = await getResult().innerText('text=You clicked');
    expect(counterText).toBe('You clicked 3 times.');
  });

  test('Dart Starter', async ({ page, getTestUrl }) => {
    // the Dart toolchain (DDC, the analyzer and a subset of pub) is downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, getResult, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Dart Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the button stays disabled until the compiled program has run and wired it up
    await expect(getResult().locator('#counter-button')).toBeEnabled({ timeout: 280_000 });

    await getResult().click('text=Click me');
    await getResult().click('text=Click me');
    await getResult().click('text=Click me');

    await expect(getResult().locator('h1')).toHaveText('Hello, Dart!');
    await expect(getResult().locator('text=You clicked')).toHaveText('You clicked 3 times.');
  });

  test('Flutter Starter', async ({ page, getTestUrl }) => {
    // the Flutter toolchain and the engine are downloaded on the first run
    test.slow();

    await page.goto(getTestUrl());

    const { app, waitForResultUpdate } = await getLoadedApp(page);

    await app.click('[aria-label="Project"]');
    await app.click('text=New');
    await app.click('text=Flutter Starter');

    await waitForEditorFocus(app);
    await waitForResultUpdate();

    // the app renders to a canvas, so the engine booting is asserted through the line its main()
    // prints
    await app.click('#tools-pane-titles > .console');
    await app.waitForFunction(
      () =>
        [...document.querySelectorAll('#console-container .luna-console-log-item')].some((item) =>
          item.textContent?.includes('Hello from Flutter!'),
        ),
      undefined,
      { timeout: 280_000 },
    );
  });
});
