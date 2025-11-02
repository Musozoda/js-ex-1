// eslint.config.mjs
import js from "@eslint/js";
import pluginImport from "eslint-plugin-import";
import pluginN from "eslint-plugin-n";
import globals from "globals";

export default [
  // Базовые рекомендованные правила ESLint
  js.configs.recommended,

  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node, // Глобали Node.js
      },
    },
    plugins: {
      n: pluginN,
      import: pluginImport,
    },
    rules: {
      // Общие правила
      "no-unused-vars": "warn",
      "no-undef": "error",
      "no-console": "off",

      // Импорт-правила (аккуратнее с порядком импортов)
      "import/order": [
        "warn",
        {
          "newlines-between": "always",
          "alphabetize": { "order": "asc", "caseInsensitive": true }
        }
      ],

      // Плагины node (n)
      "n/no-missing-import": "warn",
      "n/no-unsupported-features/es-builtins": "off"
    },
  },
];
