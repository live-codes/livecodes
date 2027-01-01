const esbuild = require('esbuild');
const { minify: minifyHTML, default: minifyHTMLPlugin } = require('esbuild-plugin-minify-html');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const { bundleTypes } = require('./bundle-types');
const { cleanTypes } = require('./clean-types');
const { applyHash } = require('./hash');
const { injectCss } = require('./inject-css');
const { buildStyles } = require('./styles');
const { createTemplatesJson } = require('./templates-json.mjs');
const { buildI18n, buildLocalePathLoader } = require('./i18n');
const { arrToObj, mkdir, uint8arrayToString, iife, getFileNames, getEnvVars } = require('./utils');

const args = process.argv.slice(2);
const devMode = args.includes('--dev');
const root = path.resolve(__dirname + '/..');
const outDir = path.resolve(root, 'build');

const minifyHTMLOptions = {
  collapseWhitespace: true,
  collapseBooleanAttributes: true,
  minifyJS: true,
  minifyCSS: true,
  processScripts: ['importmap'],
};

const copyFile = async (filePath, outputName, replace) => {
  const src = path.resolve(root, filePath);
  const dist = path.resolve(outDir, outputName);
  if (devMode || !filePath.endsWith('.html')) {
    return fs.promises.copyFile(src, dist);
  }
  let content = await fs.promises.readFile(src, 'utf8');
  if (typeof replace === 'function') {
    content = replace(content);
  }
  const minified = await minifyHTML(content, minifyHTMLOptions);
  fs.writeFileSync(dist, minified, 'utf8');
};

const addBaseUrl = (content) => {
  let baseUrl = process.env.BASE_URL;
  if (baseUrl && baseUrl !== '/') {
    if (!baseUrl.startsWith('/') && !baseUrl.startsWith('http')) {
      baseUrl = `/${baseUrl}`;
    }
    if (!baseUrl.endsWith('/')) {
      baseUrl = baseUrl + '/';
    }
    return content.replaceAll('"/', `"${baseUrl}`);
  }
  return content;
};

const prepareDir = async () => {
  mkdir(outDir);
  mkdir(outDir + '/livecodes/');
  mkdir(outDir + '/sdk/');
  if (devMode) {
    mkdir(outDir + '/tmp/');
  }
  const fileNames = await getFileNames(outDir + '/livecodes/');
  await Promise.all(fileNames.map(async (f) => fs.promises.unlink(outDir + '/livecodes/' + f)));
  await Promise.all([
    // add headers
    process.env.CF_PAGES ? copyFile('src/_headers', '_headers') : Promise.resolve(),
    copyFile('src/netlify.toml', 'netlify.toml'),
    copyFile('src/favicon.ico', 'favicon.ico'),
    copyFile('src/404.html', '404.html', addBaseUrl),
    copyFile('src/index.html', 'index.html'),
    copyFile('src/livecodes/html/app-base.html', 'app.html'),
  ]);
};

/** @type {Partial<esbuild.BuildOptions>} */
const baseOptions = {
  bundle: true,
  minify: devMode ? false : true,
  outdir: 'build/livecodes',
  format: 'esm',
  target: 'es2020',
  sourcemap: false,
  sourcesContent: true,
  define: {
    ...getEnvVars(devMode),
  },
  loader: { '.html': 'text', '.raw.js': 'text', '.ttf': 'file' },
  logLevel: 'error',
  external: ['codemirror', '@codemirror/*', '@lezer/*', '@replit/codemirror-*', 'rainbowbrackets'],
  plugins: [...(devMode ? [] : [minifyHTMLPlugin(minifyHTMLOptions)])],
};

const sdkBuild = async () => {
  const sdkSrcDir = 'src/sdk/';
  const sdkOutDir = 'sdk/';

  await Promise.all([
    copyFile('LICENSE', sdkOutDir + 'LICENSE'),
    copyFile('README.md', sdkOutDir + 'README.md'),
    copyFile(sdkSrcDir + 'package.sdk.json', sdkOutDir + 'package.json'),
    copyFile(sdkSrcDir + 'LiveCodes.svelte', sdkOutDir + 'LiveCodes.svelte'),
  ]);

  if (!devMode) {
    fs.promises.cp(path.resolve('.agents', 'skills'), path.resolve(outDir, sdkOutDir, 'skills'), {
      recursive: true,
      filter: (srcPath) => !srcPath.includes('_artifacts'),
    });
  }

  const sdkOptions = {
    ...baseOptions,
    target: 'es2018',
    outdir: undefined,
  };

  return Promise.all([
    esbuild.build({
      ...sdkOptions,
      entryPoints: {
        livecodes: sdkSrcDir + 'index.ts',
        preact: sdkSrcDir + 'preact.ts',
        react: sdkSrcDir + 'react.tsx',
        solid: sdkSrcDir + 'solid.ts',
        svelte: sdkSrcDir + 'svelte.ts',
        vue: sdkSrcDir + 'vue.ts',
      },
      outdir: path.resolve(outDir, sdkOutDir),
      external: ['preact', 'react', 'solid-js', 'svelte', 'vue'],
      jsx: 'automatic',
      alias: {
        '@vue/runtime-core': 'vue',
      },
    }),
    esbuild.build({
      ...sdkOptions,
      entryPoints: [sdkSrcDir + 'index.ts'],
      outdir: undefined,
      outfile: path.resolve(outDir, sdkOutDir, 'livecodes.cjs'),
      format: 'cjs',
    }),
    esbuild.build({
      ...sdkOptions,
      entryPoints: {
        'livecodes.umd': sdkSrcDir + 'livecodes.umd.ts',
        'web-components': sdkSrcDir + 'web-components.ts',
      },
      outdir: path.resolve(outDir, sdkOutDir),
      format: 'iife',
    }),
    /** @type {Promise<void>} */ (
      new Promise((resolve) => {
        exec('npx tsc -p tsconfig.sdk.json', () => {
          cleanTypes();
          if (!devMode) {
            // for backward compatibility
            // and to provide a bundled file for use as custom types in livecodes if needed
            bundleTypes();
          }
          resolve();
        });
      })
    ),
  ]);
};

const esmBuild = () =>
  esbuild.build({
    ...baseOptions,
    entryPoints: [
      'app.ts',
      'embed.ts',
      'headless.ts',
      'templates/starter/index.ts',
      'editor/monaco/monaco.ts',
      'editor/codemirror/codemirror.ts',
      'editor/codejar/codejar.ts',
      'editor/blockly/blockly.ts',
      'editor/quill/quill.ts',
      'import/import-src.ts',
      'services/firebase.ts',
      'services/google-fonts.ts',
      'languages/language-info.ts',
      'export/export.ts',
      'sync/sync.ts',
      'types/bundle-types.ts',
      'UI/open.ts',
      'UI/resources.ts',
      'UI/assets.ts',
      'UI/snippets.ts',
      'UI/backup.ts',
      'UI/broadcast.ts',
      'UI/import.ts',
      'UI/share.ts',
      'UI/deploy.ts',
      'UI/sync-ui.ts',
      'UI/embed-ui.ts',
      'UI/editor-settings.ts',
      'UI/code-to-image.ts',
      'languages/diagrams/lang-diagrams-compiler-esm.ts',
      'languages/postgresql/lang-postgresql-compiler-esm.ts',
      'languages/duckdb/lang-duckdb-compiler-esm.ts',
      'languages/r/lang-r-script-esm.ts',
      'languages/ocaml-js/lang-ocaml-js-compiler-esm.ts',
      'languages/rescript/lang-rescript-compiler-esm.ts',
      'i18n/i18n.ts',
    ]
      .map((x) => 'src/livecodes/' + x)
      .reduce(arrToObj, {}),
  });

const iifeBuild = () =>
  esbuild.build({
    ...baseOptions,
    format: 'iife',
    entryPoints: [
      'index.ts',
      'compiler/compile.page.ts',
      'compiler/compiler-utils.ts',
      'editor/custom-editor-utils.ts',
      'result/result-utils.ts',
      'languages/art-template/lang-art-template-compiler.ts',
      'languages/assemblyscript/lang-assemblyscript-script.ts',
      'languages/assemblyscript/lang-assemblyscript-compiler.ts',
      'languages/astro/lang-astro-compiler.ts',
      'languages/clio/lang-clio-compiler.ts',
      'languages/kotlin/lang-kotlin-compiler.ts',
      'languages/kotlin/lang-kotlin-wasm-script.ts',
      'languages/commonlisp/lang-commonlisp-script.ts',
      'languages/java-8/lang-java-8-script.ts',
      'languages/java-wasm/lang-java-wasm-script.ts',
      'languages/scala-wasm/lang-scala-wasm-script.ts',
      'languages/cpp/lang-cpp-script.ts',
      'languages/clang-wasm/lang-clang-wasm-script.ts',
      'languages/nim/lang-nim-wasm-script.ts',
      'languages/janet-wasm/lang-janet-wasm-script.ts',
      'languages/io/lang-io-script.ts',
      'languages/self/lang-self-script.ts',
      'languages/fortran-wasm/lang-fortran-wasm-script.ts',
      'languages/d-wasm/lang-d-wasm-script.ts',
      'languages/crystal/lang-crystal-wasm-script.ts',
      'languages/odin-wasm/lang-odin-wasm-script.ts',
      'languages/cobol-wasm/lang-cobol-wasm-script.ts',
      'languages/v-wasm/lang-v-wasm-script.ts',
      'languages/elixir-wasm/lang-elixir-wasm-script.ts',
      'languages/erlang-wasm/lang-erlang-wasm-script.ts',
      'languages/go-wasm/lang-go-wasm-script.ts',
      'languages/csharp-wasm/lang-csharp-wasm-script.ts',
      'languages/fanak/lang-fanak-script.ts',
      'languages/vb-wasm/lang-vb-wasm-script.ts',
      'languages/zig-wasm/lang-zig-wasm-script.ts',
      'languages/dart/lang-dart-compiler.ts',
      'languages/dart/lang-dart-script.ts',
      'languages/flutter/lang-flutter-script.ts',
      'languages/dot/lang-dot-compiler.ts',
      'languages/ejs/lang-ejs-compiler.ts',
      'languages/elm/lang-elm-compiler.ts',
      'languages/eta/lang-eta-compiler.ts',
      'languages/fsharp/lang-fsharp-compiler.ts',
      'languages/fsharp-wasm/lang-fsharp-wasm-script.ts',
      'languages/haml/lang-haml-compiler.ts',
      'languages/handlebars/lang-handlebars-compiler.ts',
      'languages/haskell/lang-haskell-script.ts',
      'languages/haskell-wasm/lang-haskell-wasm-script.ts',
      'languages/imba/lang-imba-compiler.ts',
      'languages/jinja/lang-jinja-compiler.ts',
      'languages/julia/lang-julia-script.ts',
      'languages/liquid/lang-liquid-compiler.ts',
      'languages/lua-wasm/lang-lua-wasm-script.ts',
      'languages/malina/lang-malina-compiler.ts',
      'languages/markdown/lang-markdown-compiler.ts',
      'languages/markdown/lang-markdown-script.ts',
      'languages/minizinc/lang-minizinc-script.ts',
      'languages/mustache/lang-mustache-compiler.ts',
      'languages/nunjucks/lang-nunjucks-compiler.ts',
      'languages/pascal/lang-pascal-compiler.ts',
      'languages/perl/lang-perl-script.ts',
      'languages/php-wasm/lang-php-wasm-script.ts',
      'languages/prolog/lang-prolog-script.ts',
      'languages/pug/lang-pug-compiler.ts',
      'languages/python-wasm/lang-python-wasm-script.ts',
      'languages/rescript/lang-rescript-formatter.ts',
      'languages/riot/lang-riot-compiler.ts',
      'languages/ruby-wasm/lang-ruby-wasm-script.ts',
      'languages/rust-wasm/lang-rust-wasm-script.ts',
      'languages/rattle-wasm/lang-rattle-wasm-script.ts',
      'languages/scss/lang-scss-compiler.ts',
      'languages/solid/lang-solid-compiler.ts',
      'languages/sql/lang-sql-compiler.ts',
      'languages/swift-wasm/lang-swift-wasm-script.ts',
      'languages/ada-wasm/lang-ada-wasm-script.ts',
      'languages/assembly-wasm/lang-assembly-wasm-script.ts',
      'languages/blazor-wasm/lang-blazor-wasm-script.ts',
      'languages/sql/lang-sql-script.ts',
      'languages/svelte/lang-svelte-compiler.ts',
      'languages/tcl/lang-tcl-script.ts',
      'languages/twig/lang-twig-compiler.ts',
      'languages/typst/lang-typst-compiler.ts',
      'languages/vento/lang-vento-compiler.ts',
      'languages/vue/lang-vue-compiler.ts',
      'languages/vue2/lang-vue2-compiler.ts',
      'languages/wat/lang-wat-compiler.ts',
      'languages/wat/lang-wat-script.ts',
      'languages/teal/lang-teal-compiler.ts',
      'languages/fennel/lang-fennel-compiler.ts',
      'languages/gleam/lang-gleam-compiler.ts',
      'languages/tailwindcss/processor-tailwindcss-compiler.ts',
      'languages/windicss/processor-windicss-compiler.ts',
      'languages/unocss/processor-unocss-compiler.ts',
      'languages/lightningcss/processor-lightningcss-compiler.ts',
      'languages/postcss/processor-postcss-compiler.ts',
    ]
      .map((x) => 'src/livecodes/' + x)
      .reduce(arrToObj, {}),
  });

/** @type {Partial<esbuild.BuildOptions>} */
const workerOptions = {
  ...baseOptions,
  entryPoints: [
    'src/livecodes/compiler/compile.worker.ts',
    'src/livecodes/formatter/format.worker.ts',
    'src/livecodes/sync/sync.worker.ts',
  ],
  write: false,
};

const workersBuild = () =>
  esbuild.build(workerOptions).then((worker) => {
    for (let out of worker.outputFiles || []) {
      const content = uint8arrayToString(out.contents);
      const filename = path.basename(out.path);
      fs.writeFile(
        path.resolve('build/livecodes', filename),
        filename.endsWith('.map') ? content : iife(content),
        () => {},
      );
    }
  });

const functionsBuild = () =>
  esbuild.build({
    ...baseOptions,
    outdir: 'functions/vendors',
    entryPoints: ['src/livecodes/utils/compression.ts'],
  });

const stylesBuild = () => buildStyles(devMode);

prepareDir().then(async () => {
  await buildLocalePathLoader();
  Promise.all([
    esmBuild(),
    iifeBuild(),
    workersBuild(),
    stylesBuild(),
    sdkBuild(),
    buildI18n(),
  ]).then(async () => {
    if (!devMode) {
      functionsBuild();
    }
    await applyHash({ devMode });
    await injectCss();
    if (devMode) {
      await createTemplatesJson();
      fs.writeFileSync(
        path.resolve('build/tmp/trigger-reload.txt'),
        new Date().toISOString(),
        'utf8',
      );
    }
    console.log('built to: ' + baseOptions.outdir + '/');
  });
});
