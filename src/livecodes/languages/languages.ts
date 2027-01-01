import type { LanguageSpecs } from '../models';
import { adaWasm } from './ada-wasm';
import { artTemplate } from './art-template';
import { asciidoc } from './asciidoc';
import { assemblyWasm } from './assembly-wasm';
import { assemblyscript } from './assemblyscript';
import { astro } from './astro';
import { babel } from './babel';
import { bbcode } from './bbcode';
import { blazorWasm } from './blazor-wasm';
import { blockly } from './blockly';
import { civet } from './civet';
import { cWasm, cppWasm, objcWasm, objcppWasm } from './clang-wasm';
import { clio } from './clio';
import { clojurescriptCherry } from './clojurescript-cherry';
import { clojurescriptSelfHosted } from './clojurescript-selfhosted';
import { cobolWasm } from './cobol-wasm';
import { coffeescript } from './coffeescript';
import { commonlisp } from './commonlisp';
import { cpp } from './cpp';
import { crystalWasm } from './crystal';
import { csharpWasm } from './csharp-wasm';
import { css } from './css';
import { dWasm } from './d-wasm';
import { dart } from './dart';
import { diagrams } from './diagrams';
import { dot } from './dot';
import { duckdb } from './duckdb';
import { ejs } from './ejs';
import { elixirWasm } from './elixir-wasm';
import { elm } from './elm';
import { erlangWasm } from './erlang-wasm';
import { eta } from './eta';
import { fanak } from './fanak';
import { fennel } from './fennel';
import { flow } from './flow';
import { flutter } from './flutter';
import { fortranWasm } from './fortran-wasm';
import { fsharp } from './fsharp';
import { fsharpWasm } from './fsharp-wasm';
import { gleam } from './gleam';
import { go } from './go';
import { goWasm } from './go-wasm';
import { haml } from './haml';
import { handlebars } from './handlebars';
import { haskell } from './haskell';
import { haskellWasm } from './haskell-wasm';
import { html } from './html';
import { imba } from './imba';
import { io } from './io';
import { janetWasm } from './janet-wasm';
import { java8 } from './java-8';
import { javaWasm } from './java-wasm';
import { javascript } from './javascript';
import { jinja } from './jinja';
import { jsx, tsx } from './jsx';
import { julia } from './julia';
import { kotlin } from './kotlin';
import { latex } from './latex';
import { less } from './less';
import { liquid } from './liquid';
import { livescript } from './livescript';
import { lua } from './lua';
import { luaWasm } from './lua-wasm';
import { malina } from './malina';
import { markdown } from './markdown';
import { mdx } from './mdx';
import { minizinc } from './minizinc';
import { mjml } from './mjml';
import { mustache } from './mustache';
import { nim, nimWasm } from './nim';
import { nunjucks } from './nunjucks';
import { ocaml } from './ocaml';
import { ocamlJs } from './ocaml-js';
import { odinWasm } from './odin-wasm';
import { pascal } from './pascal';
import { perl } from './perl';
import { php } from './php';
import { phpWasm } from './php-wasm';
import { postgresql } from './postgresql';
import { prolog } from './prolog';
import { pug } from './pug';
import { python } from './python';
import { pythonWasm } from './python-wasm';
import { r } from './r';
import { rattleWasm } from './rattle-wasm';
import { react, reactTsx } from './react';
import { reactNative, reactNativeTsx } from './react-native';
import { reason } from './reason';
import { rescript } from './rescript';
import { richtext } from './richtext';
import { riot } from './riot';
import { ruby } from './ruby';
import { rubyWasm } from './ruby-wasm';
import { rustWasm } from './rust-wasm';
import { scalaWasm } from './scala-wasm';
import { scheme } from './scheme';
import { sass, scss } from './scss';
import { self } from './self';
import { solid, solidTsx } from './solid';
import { sql } from './sql';
import { stencil } from './stencil';
import { stylis } from './stylis';
import { stylus } from './stylus';
import { sucrase } from './sucrase';
import { svelte, svelteApp } from './svelte';
import { swiftWasm } from './swift-wasm';
import { tcl } from './tcl';
import { teal } from './teal';
import { twig } from './twig';
import { typescript } from './typescript';
import { typst } from './typst';
import { vWasm } from './v-wasm';
import { vbWasm } from './vb-wasm';
import { vento } from './vento';
import { vue, vueApp } from './vue';
import { vue2 } from './vue2';
import { wat } from './wat';
import { zigWasm } from './zig-wasm';

export const languages: LanguageSpecs[] = [
  html,
  markdown,
  mdx,
  astro,
  pug,
  asciidoc,
  latex,
  typst,
  haml,
  mustache,
  handlebars,
  ejs,
  eta,
  nunjucks,
  liquid,
  dot,
  twig,
  vento,
  artTemplate,
  jinja,
  bbcode,
  mjml,
  diagrams,
  richtext,
  css,
  scss,
  sass,
  less,
  stylus,
  stylis,
  javascript,
  typescript,
  flow,
  babel,
  sucrase,
  jsx,
  tsx,
  react,
  reactTsx,
  reactNative,
  reactNativeTsx,
  vue,
  vue2,
  vueApp,
  svelte,
  svelteApp,
  stencil,
  solid,
  solidTsx,
  riot,
  malina,
  coffeescript,
  livescript,
  civet,
  clio,
  imba,
  elm,
  rescript,
  reason,
  ocaml,
  ocamlJs,
  nim,
  nimWasm,
  crystalWasm,
  odinWasm,
  janetWasm,
  io,
  self,
  python,
  pythonWasm,
  r,
  ruby,
  rubyWasm,
  go,
  goWasm,
  php,
  phpWasm,
  cpp,
  cWasm,
  cppWasm,
  objcWasm,
  objcppWasm,
  fortranWasm,
  dWasm,
  dart,
  flutter,
  cobolWasm,
  rustWasm,
  rattleWasm,
  scalaWasm,
  swiftWasm,
  zigWasm,
  javaWasm,
  java8,
  csharpWasm,
  blazorWasm,
  vWasm,
  vbWasm,
  fsharp,
  fsharpWasm,
  fanak,
  elixirWasm,
  erlangWasm,
  haskell,
  haskellWasm,
  scheme,
  commonlisp,
  clojurescriptCherry,
  clojurescriptSelfHosted,
  gleam,
  perl,
  lua,
  luaWasm,
  teal,
  fennel,
  julia,
  kotlin,
  tcl,
  adaWasm,
  pascal,
  assemblyscript,
  wat,
  assemblyWasm,
  sql,
  postgresql,
  duckdb,
  prolog,
  minizinc,
  blockly,
];
