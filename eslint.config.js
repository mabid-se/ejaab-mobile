const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*', 'src/types/api.ts']),
  expoConfig,
  {
    files: ['src/**'],
    rules: {
      'no-nested-ternary': 'error',
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['./*', '../*'], message: 'Use the @/ alias.' }] },
      ],
    },
  },
]);
