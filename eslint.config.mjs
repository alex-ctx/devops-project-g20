import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint'; // added for TypeScript
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['coverage/**', 'dist/**'] }, // dist added
  js.configs.recommended,
  ...tseslint.configs.recommended, // added for TypeScript
  {
    files: ['**/*.ts'], // .ts instead of .js
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      // TypeScript version of no-unused-vars
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['**/*.test.ts'],
    languageOptions: { globals: globals.jest },
  },
  prettier,
];
