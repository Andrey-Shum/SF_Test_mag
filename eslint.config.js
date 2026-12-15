module.exports = [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        window: 'readonly', document: 'readonly', fetch: 'readonly',
        localStorage: 'readonly', process: 'readonly', setInterval: 'readonly',
        clearInterval: 'readonly', URLSearchParams: 'readonly', Intl: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },
];
