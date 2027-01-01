import type { Template } from '../../models';

export const rattleWasmStarter: Template = {
  name: 'rattle-wasm',
  aliases: ['rattle', 'rt'],
  title: window.deps.translateString('templates.starter.rattle-wasm', 'Rattle (Wasm) Starter'),
  thumbnail: 'assets/templates/rattle.svg',
  activeEditor: 'script',
  markup: {
    language: 'html',
    content: String.raw`
<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/rattle.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  livecodes.rattleWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    button.onclick = async () => {
      button.disabled = true;
      const { output } = await livecodes.rattleWasm.run(window.count);
      update(output);
    };

    try {
      await livecodes.rattleWasm.loaded;
      update(livecodes.rattleWasm.output);
    } catch {
      button.innerText = "Retry";
      button.disabled = false;
    }

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
</script>
`.trimStart(),
  },
  style: {
    language: 'css',
    content: `
.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`.trimStart(),
  },
  script: {
    language: 'rattle-wasm',
    content: `
#![dialect(Rust)]

use std::io::Read;

fn main() {
    let mut input = String::new();
    std::io::stdin().read_to_string(&mut input).unwrap();
    let count: i64 = input.trim().parse().unwrap_or(-1);
    println!("Rattle");
    println!("{}", count + 1);
}
`.trimStart(),
  },
};
