// Builds the DTCG Token source in tokens/ into CSS custom properties.
// Output: dist/tokens/tokens.css, every Token in the `dod.tokens` cascade layer (ADR-0007, ADR-0008).
import StyleDictionary from 'style-dictionary';
import { fileHeader, formattedVariables } from 'style-dictionary/utils';

const LAYER_ORDER = '@layer dod.reset, dod.tokens, dod.components;';

StyleDictionary.registerFormat({
  name: 'dod/css-layered',
  format: async ({ dictionary, file, options }) => {
    const header = await fileHeader({ file });
    const variables = formattedVariables({
      format: 'css',
      dictionary,
      outputReferences: true,
      usesDtcg: true,
      formatting: { indentation: '    ' },
    });
    return `${header}${LAYER_ORDER}\n\n@layer dod.tokens {\n  ${options.selector ?? ':root'} {\n${variables}\n  }\n}\n`;
  },
});

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  usesDtcg: true,
  log: { verbosity: 'default', warnings: 'error' },
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'dod',
      buildPath: 'dist/tokens/',
      files: [{ destination: 'tokens.css', format: 'dod/css-layered', options: { selector: ':root' } }],
    },
  },
});

await sd.buildAllPlatforms();
