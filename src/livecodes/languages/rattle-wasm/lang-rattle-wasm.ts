import { codemirrorLegacy } from '../../editor/codemirror/utils';
import type { Config, LanguageSpecs } from '../../models';
import { getLanguageCustomSettings } from '../../utils';
import { codeMirrorBaseUrl, monacoLanguagesBaseUrl } from '../../vendors';

const getSettingsScript = (config: Config) => {
  const settings = getLanguageCustomSettings('rattle-wasm', config);
  const serialized = JSON.stringify(settings).replaceAll('<', String.raw`\u003c`);
  return `window.livecodes = window.livecodes || {};
window.livecodes.rattleWasm = window.livecodes.rattleWasm || {};
window.livecodes.rattleWasm.settings = { "rattle-wasm": ${serialized} };`;
};

export const rattleWasm: LanguageSpecs = {
  name: 'rattle-wasm',
  title: 'Rattle (Wasm)',
  compiler: {
    factory: () => async (code) => code,
    scripts: ({ baseUrl }) => [baseUrl + '{{hash:lang-rattle-wasm-script.js}}'],
    inlineScript: ({ config }) => getSettingsScript(config),
    scriptType: 'text/rattle-wasm',
    compiledCodeLanguage: 'rattle-wasm',
    liveReload: true,
  },
  extensions: ['rt', 'rattle', 'wasm.rt'],
  editor: 'script',
  editorSupport: {
    monaco: { languageSupport: monacoLanguagesBaseUrl + 'rust.js', language: 'rust' },
    codemirror: {
      languageSupport: async () =>
        codemirrorLegacy((await import(codeMirrorBaseUrl + 'codemirror-lang-rust.js')).rust),
    },
    codejar: { language: 'rust' },
  },
  largeDownload: true,
};
