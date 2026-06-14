// ref: https://roboin.io/article/2024/08/13/eslint-now-supports-typescript-based-config-files/

import type antfu from "@antfu/eslint-config";
import { perfectionist } from "@antfu/eslint-config";
import typefest from "eslint-plugin-typefest";
import { produce } from "immer";

// ref: https://github.com/antfu/eslint-config/issues/661#issuecomment-2632730969
const perfectionistRules = await perfectionist({});

type ConfigAntfu = Parameters<typeof antfu>[0];
type Config = Parameters<typeof antfu>[1];

export const configTsTsx = {
  ignores: ["/panda/", "/panda-studio/", "/panda.config.ts"],
  stylistic: {
    quotes: "double",
    semi: true,
    overrides: {
      "comma-dangle": ["error", "always-multiline"],
      "jsonc/comma-dangle": ["error", "always-multiline"],
      "perfectionist/sort-jsx-props": "warn",
      "arrow-body-style": ["error", "as-needed"],
      "no-restricted-imports": ["error", { patterns: ["../*"] }],
      "unused-imports/no-unused-imports": "warn",
      "style/arrow-parens": ["error", "always"],
      "style/brace-style": ["error", "1tbs"],
    },
  },
  typescript: {
    parserOptions: {
      project: ["./tsconfig.json"],
    },
    overrides: {
      "ts/consistent-type-definitions": ["error", "type"],
      "ts/explicit-function-return-type": [
        "error",
        { allowExpressions: true, allowHigherOrderFunctions: true },
      ],
      "ts/explicit-member-accessibility": ["error"],
      "ts/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "UPPER_CASE", "PascalCase"],
          leadingUnderscore: "allowSingleOrDouble",
        },
      ],
      "ts/no-floating-promises": ["error"],
      "ts/no-misused-promises": ["error"],
      "ts/no-confusing-void-expression": ["error"],
      "ts/strict-boolean-expressions": ["error"],
      "ts/switch-exhaustiveness-check": ["error"],
      "ts/array-type": ["error", { default: "array-simple" }],
      "ts/no-unsafe-argument": "error",

      // https://typescript-eslint.io/rules/dot-notation/
      "dot-notation": "off",
      "ts/dot-notation": "error",

      "ts/no-redeclare": "off",
      "ts/no-unnecessary-condition": "error",
    },
  },
  rules: {
    "antfu/no-top-level-await": "off",
    "perfectionist/sort-imports": [
      "error",
      {
        // @ts-expect-error: import のソート順序の決定を perfectionist に任せる
        ...perfectionistRules[0].rules["perfectionist/sort-imports"][1],
        environment: "bun",
      },
    ],
  },
  formatters: true,
  isInEditor: false,
} satisfies ConfigAntfu;

export const configTypeFest = produce(typefest.configs.recommended, (draft) => {
  draft.rules["typefest/prefer-ts-extras-assert-present"] = "off";
  draft.rules["typefest/prefer-ts-extras-is-present"] = "off";
}) satisfies Config;
