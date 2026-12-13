import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist', '.vercel'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    // Components are only referenced from JSX, so ignore capitalised names
    rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }] },
  },
];
