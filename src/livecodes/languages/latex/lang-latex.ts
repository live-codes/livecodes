import { codemirrorLegacy } from '../../editor/codemirror/utils';
import type { LanguageSpecs } from '../../models';
import { codemirrorLegacyModesBaseUrl, latexBaseUrl, monacoLanguagesBaseUrl } from '../../vendors';
import { runOutsideWorker } from './lang-latex-compiler';

export const latex: LanguageSpecs = {
  name: 'latex',
  title: 'LaTeX',
  compiler: {
    factory: () => async (code) => code,
    runOutsideWorker,
    scripts: [latexBaseUrl + 'js/base.js'],
    compiledCodeLanguage: 'html',
  },
  extensions: ['tex', 'latex', 'ltx'],
  editor: 'markup',
  editorSupport: {
    monaco: { languageSupport: monacoLanguagesBaseUrl + 'latex.js' },
    codemirror: {
      language: 'latex',
      languageSupport: async () =>
        codemirrorLegacy((await import(codemirrorLegacyModesBaseUrl + 'stex.js')).stex),
    },
    codejar: { language: 'latex' },
  },
};
