import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

// `vite build` builds the website into dist/.
// `vite build --mode extension` builds the Chrome new-tab extension into
// dist-extension/, from the same index.html and source.
export default defineConfig(({ mode }) =>
  mode === 'extension'
    ? {
        publicDir: 'extension/public',
        build: { outDir: 'dist-extension', emptyOutDir: true },
        plugins: [extensionPage(), bundledFontNames(), manifest()],
      }
    : {},
);

/** Adapt index.html for the new-tab page. */
function extensionPage(): Plugin {
  const edits: [RegExp, string][] = [
    // Fonts for the main text are bundled instead (see src/newtab.ts).
    [/\s*<link\s+rel="stylesheet"\s+href="https:\/\/fonts\.googleapis\.com[^>]*>/, ''],
    [/\s*<link rel="icon"[^>]*>/, ''],
    [/<title>Sage<\/title>/, '<title>New Tab</title>'],
    [/src="\/src\/main\.ts"/, 'src="/src/newtab.ts"'],
  ];
  return {
    name: 'sage-extension-page',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        for (const [pattern, replacement] of edits) {
          if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}; update vite.config.ts`);
          html = html.replace(pattern, replacement);
        }
        return html;
      },
    },
  };
}

/** Fontsource names its faces "… Variable"; use the names the stylesheet and data already ask for. */
function bundledFontNames(): Plugin {
  return {
    name: 'sage-bundled-font-names',
    transform(code, id) {
      if (!id.includes('@fontsource-variable/') || !id.endsWith('.css')) return;
      return code.replace(/font-family: '(Source Serif 4|Noto Serif) Variable'/g, "font-family: '$1'");
    },
  };
}

/** Write manifest.json, taking the version from package.json. */
function manifest(): Plugin {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  const icons = Object.fromEntries([16, 32, 48, 128].map((size) => [size, `icons/icon-${size}.png`]));
  return {
    name: 'sage-manifest',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'manifest.json',
        source: JSON.stringify(
          {
            manifest_version: 3,
            name: 'Sage: wisdoms in every new tab',
            short_name: 'Sage',
            description:
              'Short wisdoms from around the world in every new tab, in the original script, transliterated and translated.',
            version: pkg.version,
            icons,
            chrome_url_overrides: { newtab: 'index.html' },
            permissions: ['storage'],
          },
          null,
          2,
        ),
      });
    },
  };
}
