import { rattleWasm } from '../lang-rattle-wasm';

describe('Rattle (Wasm) language spec', () => {
  test('is registered as rattle-wasm, with the wasm compiler script', () => {
    expect(rattleWasm.name).toBe('rattle-wasm');
    expect(rattleWasm.title).toBe('Rattle (Wasm)');
    expect(rattleWasm.compiler).toMatchObject({
      scriptType: 'text/rattle-wasm',
      compiledCodeLanguage: 'rattle-wasm',
      liveReload: true,
    });
  });

  test('accepts the Rattle extensions', () => {
    expect(rattleWasm.extensions).toEqual(expect.arrayContaining(['rt', 'rattle', 'wasm.rt']));
  });

  test('warns that the first run is a large download', () => {
    expect(rattleWasm.largeDownload).toBe(true);
  });

  test('loads the compiler script the build produces', () => {
    const compiler = rattleWasm.compiler as unknown as {
      scripts: (options: { baseUrl: string }) => string[];
    };
    expect(compiler.scripts({ baseUrl: '/' })).toEqual(['/{{hash:lang-rattle-wasm-script.js}}']);
  });

  test('passes custom settings to the result page without closing the script tag', () => {
    const compiler = rattleWasm.compiler as unknown as {
      inlineScript: (options: { config: unknown }) => string;
    };
    const script = compiler.inlineScript({
      config: { customSettings: { 'rattle-wasm': { args: ['</script>'] } } },
    });
    expect(script).toContain('window.livecodes.rattleWasm.settings');
    expect(script).toContain('\\u003c/script>');
    expect(script).not.toContain('</script>');
  });

  test('highlights with the Rust grammars', () => {
    expect(rattleWasm.editorSupport?.monaco).toMatchObject({ language: 'rust' });
    expect(rattleWasm.editorSupport?.codemirror).toMatchObject({
      languageSupport: expect.any(Function),
    });
    expect(rattleWasm.editorSupport?.codejar).toEqual({ language: 'rust' });
  });
});
