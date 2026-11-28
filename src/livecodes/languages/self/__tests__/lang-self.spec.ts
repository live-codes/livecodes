import { self } from '../lang-self';

describe('Self language spec', () => {
  test('is registered as self, with the runner script', () => {
    expect(self.name).toBe('self');
    expect(self.title).toBe('Self');
    expect(self.compiler).toMatchObject({
      scriptType: 'text/self',
      compiledCodeLanguage: 'self',
    });
  });

  test('accepts the Self extension', () => {
    expect(self.extensions).toContain('self');
  });

  test('uses the script editor', () => {
    expect(self.editor).toBe('script');
  });

  test('loads the Monaco language support', () => {
    expect(self.editorSupport?.monaco?.languageSupport).toMatch(/self\.js$/);
  });
});
