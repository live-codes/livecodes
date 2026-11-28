import type { LanguageSpecs } from '../../models';
import { monacoLanguagesBaseUrl } from '../../vendors';

export const self: LanguageSpecs = {
  name: 'self',
  title: 'Self',
  compiler: {
    factory: () => async (code) => code,
    scripts: ({ baseUrl }) => [baseUrl + '{{hash:lang-self-script.js}}'],
    scriptType: 'text/self',
    compiledCodeLanguage: 'self',
  },
  extensions: ['self'],
  editor: 'script',
  editorSupport: {
    monaco: { languageSupport: monacoLanguagesBaseUrl + 'self.js' },
  },
};
