export default [
  { ignores: ["dist/**"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    rules: {
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "no-dupe-args": "error",
      "no-unsafe-finally": "error",
      "no-func-assign": "error",
      "no-constant-binary-expression": "error",
      "no-duplicate-case": "error",
    },
  },
];
