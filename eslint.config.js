import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/**', '.lighthouseci/**', 'playwright-report/**', 'test-results/**'] },
  js.configs.recommended,
  {
    files: ['docs/js/**/*.js'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['tests/**/*.js', '*.config.js', 'eslint.config.js', '*.cjs'],
    languageOptions: { globals: globals.node },
  },
];
