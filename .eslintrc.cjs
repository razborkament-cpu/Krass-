module.exports = {
  root: true,
  extends: ['universe/native', 'universe/shared/typescript-analysis'],
  parserOptions: {
    project: ['./tsconfig.base.json', './apps/mobile/tsconfig.json'],
  },
  rules: {
    'prettier/prettier': ['error', { endOfLine: 'lf' }],
  },
};
