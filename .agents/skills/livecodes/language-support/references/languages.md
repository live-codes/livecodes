# Language Reference

Complete reference for all supported languages, aliases, and extensions in LiveCodes.

## Language Assignment

Languages are assigned to editors:

| Editor   | Languages                                        |
| -------- | ------------------------------------------------ |
| `markup` | HTML, Markdown, template languages, diagrams     |
| `style`  | CSS, preprocessors (SCSS, Less, Stylus)          |
| `script` | JavaScript, TypeScript, compiled languages, WASM |

## Markup Languages

| Name         | Aliases & Extensions                  | Notes                   |
| ------------ | ------------------------------------- | ----------------------- |
| HTML         | `html`, `htm`                         | Default markup language |
| Markdown     | `markdown`, `md`, `mdown`, `mkdn`     | Compiles to HTML        |
| MDX          | `mdx`                                 | Markdown + JSX          |
| Astro        | `astro`                               | Astro SFC               |
| Pug          | `pug`, `jade`                         | Template engine         |
| Haml         | `haml`                                | Template engine         |
| AsciiDoc     | `asciidoc`, `adoc`, `asc`             | Documentation format    |
| Handlebars   | `handlebars`, `hbs`, `mustache`       | Template engine         |
| EJS          | `ejs`                                 | Embedded JavaScript     |
| Eta          | `eta`                                 | Template engine         |
| Nunjucks     | `nunjucks`, `njk`                     | Template engine         |
| Liquid       | `liquid`, `liquidjs`                  | Template engine         |
| Dot          | `dot`                                 | Template engine         |
| Twig         | `twig`                                | Template engine         |
| Vento        | `vento`, `vto`                        | Template engine         |
| Art-template | `art-template`, `art`                 | Template engine         |
| Jinja        | `jinja`                               | Template engine         |
| BBCode       | `bbcode`, `bb`                        | Forum markup            |
| MJML         | `mjml`                                | Email templates         |
| Diagrams     | `diagrams`, `diagram`, `graph`, `plt` | Graphviz, Mermaid, etc. |
| Rich Text    | `richtext`, `rte`, `rich`, `rte.html` | WYSIWYG editor          |
| Blockly      | `blockly`, `blockly.xml`              | Visual programming      |

## Style Languages

| Name    | Aliases & Extensions | Notes                                      |
| ------- | -------------------- | ------------------------------------------ |
| CSS     | `css`                | Default style language                     |
| SCSS    | `scss`               | Sass (SCSS syntax)                         |
| Sass    | `sass`               | Sass (indented syntax)                     |
| Less    | `less`               | CSS preprocessor                           |
| Stylus  | `stylus`, `styl`     | CSS preprocessor                           |
| Stylis  | `stylis`             | CSS preprocessor                           |
| PostCSS | `postcss`            | CSS processor (no default transformations) |

### CSS Processors

Enabled via `processors` config:

| Processor          | Description            |
| ------------------ | ---------------------- |
| `tailwindcss`      | Tailwind CSS framework |
| `windicss`         | Windi CSS framework    |
| `unocss`           | UnoCSS atomic CSS      |
| `tokencss`         | Design tokens          |
| `lightningcss`     | Fast CSS processing    |
| `autoprefixer`     | Vendor prefixes        |
| `postcssPresetEnv` | Future CSS features    |
| `cssmodules`       | Scoped CSS             |
| `purgecss`         | Remove unused CSS      |
| `cssnano`          | CSS minification       |

## Script Languages

### JavaScript & TypeScript

| Name             | Aliases                                                | Notes                  |
| ---------------- | ------------------------------------------------------ | ---------------------- |
| JavaScript       | `javascript`, `js`, `mjs`                              | ES modules by default  |
| TypeScript       | `typescript`, `ts`, `mts`                              | Compiles to JavaScript |
| JSX              | `jsx`, `react`                                         | React JSX              |
| TSX              | `tsx`, `react-tsx`, `react.tsx`                        | React TSX              |
| React Native JSX | `react-native`, `react-native.jsx`, `react-native-tsx` | React Native           |
| Babel            | `babel`, `es`                                          | Babel transpilation    |
| Sucrase          | `sucrase`                                              | Fast TypeScript/JSX    |
| Flow             | `flow`                                                 | Flow type checker      |
| CoffeeScript     | `coffeescript`, `coffee`                               | Compiles to JS         |
| LiveScript       | `livescript`, `ls`                                     | Compiles to JS         |
| Civet            | `civet`                                                | TypeScript alternative |
| Clio             | `clio`                                                 | Functional language    |
| Imba             | `imba`                                                 | Compiles to JS         |
| AssemblyScript   | `assemblyscript`, `as`                                 | Compiles to WASM       |
| Rescript         | `rescript`, `res`, `resi`                              | Compiles to JS         |
| Reason           | `reason`, `re`, `rei`                                  | Compiles to JS         |
| OCaml            | `ocaml`, `ml`, `mli`                                   | Compiles to JS         |

### Framework Compilation

| Name    | Aliases                              | Notes              |
| ------- | ------------------------------------ | ------------------ |
| Vue     | `vue`, `vue3`, `vue-app`, `app.vue`  | Vue SFC            |
| Vue 2   | `vue2`                               | Vue 2 SFC          |
| Svelte  | `svelte`, `svelte-app`, `app.svelte` | Svelte SFC         |
| Solid   | `solid`, `solid.jsx`, `solid.tsx`    | Solid components   |
| Stencil | `stencil`, `stencil.tsx`             | Stencil components |
| Riot    | `riot`, `riotjs`                     | Riot components    |
| Malina  | `malina`, `malinajs`                 | Malina components  |
| Ripple  | `ripple`, `ripplejs`                 | Ripple components  |
| Angular | `angular`                            | Angular components |

### Backend Languages

| Name                        | Aliases                                                                             | Notes                                                 |
| --------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Python                      | `python`, `py`                                                                      | Brython (Python -> JS)                                |
| Python (Wasm)               | `pyodide`, `python-wasm`, `py-wasm`                                                 | Pyodide runtime (~15MB)                               |
| Ruby                        | `ruby`, `rb`                                                                        | Opal (Ruby -> JS)                                     |
| Ruby (Wasm)                 | `ruby-wasm`, `wasm.rb`                                                              | Ruby WASM                                             |
| Go                          | `go`, `golang`                                                                      | Gopherjs (Go -> JS)                                   |
| Go (Wasm)                   | `go-wasm`, `wasm.go`                                                                | Go WASM                                               |
| PHP                         | `php`                                                                               | Uniter (PHP -> JS)                                    |
| PHP                         | `php`, `php-wasm`, `wasm.php`                                                       | PHP WASM                                              |
| C (Wasm)                    | `c-wasm`, `cwasm`, `wasm.c`, `c`                                                    | Clang WASM                                            |
| C++                         | `cpp`,                                                                              | JSCPP interpreter                                     |
| C++ (Wasm)                  | `cpp-wasm`, `clang`, `wasm.cpp`                                                     | Clang WASM                                            |
| Crystal (Wasm)              | `crystal-wasm`, `cr`, `crystal`                                                     | Crystal -> WASM (Clang/LLVM + WASI)                   |
| Odin (Wasm)                 | `odin-wasm`, `odin`                                                                 | Odin (wodin, direct wasm backend + WASI)              |
| Objective-C                 | `objc-wasm`, `objc`, `wasm.m`                                                       | Clang WASM                                            |
| Objective-C++               | `objcpp-wasm`, `objcpp`, `wasm.mm`                                                  | Clang WASM                                            |
| COBOL (Wasm)                | `cobol-wasm`, `cobol`, `cob`, `cbl`, `cpy`, `gnucobol`, `wasm.cobol`                | GnuCOBOL (COBOL -> WASM)                              |
| Java (Wasm)                 | `java-wasm`, `java`                                                                 | TeaVM (Java -> WASM)                                  |
| Java 8                      | `java-8`, `java8`                                                                   | DoppioJVM (Java -> JS)                                |
| C#                          | `csharp-wasm`, `cs`, `cs-wasm`, `wasm.cs`                                           | C# WASM                                               |
| Blazor (Wasm)               | `blazor-wasm`, `blazor`, `razor`, `razor-wasm`, `wasm.razor`                        | Razor components rendered by Blazor (WASM)            |
| VB.NET                      | `vb-wasm`, `vb`, `vbnet`, `wasm.vb`                                                 | VB.NET WASM                                           |
| F#                          | `fsharp`, `fs`, `fsx`                                                               | Fable (F# -> JS)                                      |
| F# (Wasm)                   | `fsharp-wasm`, `fs-wasm`, `wasm.fs`                                                 | .NET WASM                                             |
| R                           | `r`, `rlang`, `rstats`, `r-wasm`                                                    | R WASM                                                |
| Lua                         | `lua`, `lua-wasm`, `luawasm`, `wasm.lua`                                            | Lua WASM                                              |
| Teal                        | `teal`, `tl`                                                                        | Typed Lua                                             |
| Fennel                      | `fennel`, `fnl`                                                                     | Lua lisp                                              |
| Julia                       | `julia`, `jl`                                                                       | Julia runtime                                         |
| Scheme                      | `scheme`, `scm`                                                                     | BiwaScheme                                            |
| Common Lisp                 | `commonlisp`, `common-lisp`, `lisp`                                                 | Common Lisp                                           |
| ClojureScript (Cherry)      | `clojurescript-cherry`, `cljs-cherry`                                               | Cherry transpiler; imports npm packages as ES modules |
| ClojureScript (self-hosted) | `clojurescript-selfhosted`, `cljs-selfhosted`                                       | Official ClojureScript compiler; no npm imports       |
| Perl                        | `perl`, `pl`, `pm`                                                                  | Perl runtime                                          |
| Pascal                      | `pascal`, `pas`, `pp`, `pas2js`                                                     | pas2js (Pascal -> JS, WASM)                           |
| Ada (Wasm)                  | `ada`, `ada-wasm`, `adb`, `ads`, `hac`, `wasm.ada`                                  | HAC (Ada -> WASM)                                     |
| D (Wasm)                    | `d-wasm`, `d`, `di`, `dlang`, `dmd`                                                 | DMD (D -> WASM)                                       |
| Gleam                       | `gleam`                                                                             | Gleam language                                        |
| Elm                         | `elm`                                                                               | Elm compiler (WASM)                                   |
| Haskell                     | `haskell`, `hs`, `lhs`                                                              | MicroHs (not GHC)                                     |
| Haskell (Wasm)              | `haskell-wasm`, `hs-wasm`, `wasm.hs`, `hswasm`                                      | GHC WASM                                              |
| Rust (Wasm)                 | `rust-wasm`, `rs-wasm`, `wasm.rs`                                                   | Rust WASM                                             |
| Rattle (Wasm)               | `rattle-wasm`, `rattle`, `rt`, `wasm.rt`                                            | Rattle front end + rattle-wasm in WASM (unofficial)   |
| Kotlin                      | `kotlin`, `kt`, `kts`                                                               | K2 compiler (WASM); JS or Wasm target                 |
| Scala (Wasm)                | `scala-wasm`, `scala`, `wasm.scala`                                                 | Scala 3 compiler + Scala.js linker (WASM)             |
| Swift (Wasm)                | `swift-wasm`, `swift`, `wasm.swift`                                                 | Swift WASM                                            |
| Zig (Wasm)                  | `zig-wasm`, `zig`                                                                   | Zig WASM                                              |
| V (Wasm)                    | `v-wasm`, `v`, `vlang`, `wasm.v`, `vsh`                                             | V compiler in WASM                                    |
| Janet (Wasm)                | `janet-wasm`, `janet`, `wasm.janet`                                                 | Janet interpreter (WASM)                              |
| Io                          | `io`, `iolang`                                                                      | Io VM (WASM)                                          |
| Self                        | `self`                                                                              | Self interpreter (TypeScript)                         |
| Elixir (Wasm)               | `elixir-wasm`, `ex`, `exs`, `elixir`, `wasm.ex`                                     | Elixir compiler in WASM                               |
| Erlang (Wasm)               | `erlang-wasm`, `erl`, `erlang`, `wasm.erl`                                          | Erlang runtime in WASM (AtomVM)                       |
| Tcl                         | `tcl`                                                                               | Tcl interpreter                                       |
| WebAssembly                 | `wat`, `wast`, `wasm`, `webassembly`                                                | WAT format                                            |
| Assembly (Wasm)             | `assembly-wasm`, `assembly`, `asm`, `asm-wasm`, `x86`, `x86-64`, `nasm`, `wasm.asm` | Keystone + Unicorn (WASM), x86-64 assembly            |

### Typesetting

| Name  | Aliases               | Notes                  |
| ----- | --------------------- | ---------------------- |
| LaTeX | `latex`, `tex`, `ltx` | LaTeX.js (HTML output) |
| Typst | `typst`, `typ`        | Typst compiler (WASM)  |

### Data & Logic Languages

| Name       | Aliases                                                      | Notes               |
| ---------- | ------------------------------------------------------------ | ------------------- |
| SQL        | `sql`, `sqlite`, `sqlite3`                                   | SQLite in browser   |
| PostgreSQL | `pg.sql`, `pgsql.sql`, `pgsql`, `pg`, `pglite`, `postgresql` | PGLite              |
| DuckDB     | `duckdb`, `duckdb.sql`                                       | DuckDB-Wasm         |
| Prolog     | `prolog.pl`, `prolog`                                        | Prolog logic        |
| MiniZinc   | `minizinc`, `mzn`, `dzn`                                     | Constraint modeling |
| JSON       | `json`                                                       | JSON data           |
| XML        | `xml`                                                        | XML data            |

### Template Languages (Script context)

Can also be used in markup editor:

| Name       | Aliases              |
| ---------- | -------------------- |
| EJS        | `ejs`                |
| Eta        | `eta`                |
| Handlebars | `handlebars`, `hbs`  |
| Mustache   | `mustache`           |
| Nunjucks   | `nunjucks`, `njk`    |
| Liquid     | `liquid`, `liquidjs` |
| Dot        | `dot`                |
| Twig       | `twig`               |
| Vento      | `vento`, `vto`       |
| Jinja      | `jinja`              |

## CSS Presets

Pre-built CSS stylesheets:

| Preset          | Description      |
| --------------- | ---------------- |
| `normalize.css` | CSS reset        |
| `reset-css`     | Eric Meyer reset |

Set via config:

```javascript
const config = {
  cssPreset: 'normalize.css', // or 'reset-css', or ''
};
```

## CDN Providers

For module resolution via CDN:

| Prefix     | CDN                   |
| ---------- | --------------------- |
| (none)     | esm.sh (default)      |
| `esm.sh`   | esm.sh                |
| `skypack`  | Skypack               |
| `jsdelivr` | jsDelivr              |
| `unpkg`    | unpkg                 |
| `esm.run`  | esm.run               |
| `bundlejs` | bundlejs.com          |
| `bundle`   | bundlejs.com          |
| `deno`     | bundlejs.com (Deno)   |
| `npm`      | esm.sh                |
| `node`     | esm.sh                |
| `jsr`      | jsr.io via esm.sh     |
| `pr:`      | pkg.pr.new via esm.sh |

## Editor Defaults

| Editor | Default Language |
| ------ | ---------------- |
| Markup | `html`           |
| Style  | `css`            |
| Script | `javascript`     |

## Common Extensions

When loading files, extensions map to languages:

| Extension          | Language   |
| ------------------ | ---------- |
| `.html`, `.htm`    | HTML       |
| `.md`, `.markdown` | Markdown   |
| `.jsx`             | JSX        |
| `.tsx`             | TSX        |
| `.ts`              | TypeScript |
| `.vue`             | Vue        |
| `.svelte`          | Svelte     |
| `.scss`, `.sass`   | SCSS/Sass  |
| `.less`            | Less       |
| `.styl`            | Stylus     |
| `.py`              | Python     |
| `.rb`              | Ruby       |
| `.go`              | Go         |
| `.php`             | PHP        |
| `.java`            | Java       |
| `.pas`, `.pp`      | Pascal     |
