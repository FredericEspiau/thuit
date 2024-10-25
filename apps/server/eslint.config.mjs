import perfectionist from "eslint-plugin-perfectionist";
import tseslint from "typescript-eslint";

export default tseslint.config(
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      sourceType: "module",
    },
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
    rules: {
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  perfectionist.configs["recommended-natural"],
  {
    rules: {
      "perfectionist/sort-imports": [
        "error",
        {
          customGroups: {
            type: {
              effect: ["effect", "effect/*", "@effect/**/*"],
              domain: ["#domain/**/*"],
            },
            value: {
              effect: ["effect", "effect/*", "@effect/**/*"],
              domain: ["#domain/**/*"],
            },
          },
          groups: [
            ["builtin", "builtin-type"],
            "effect",
            ["external", "external-type"],
            "domain",
            ["internal", "internal-type"],
            ["sibling", "sibling-type"],
            ["parent", "parent-type"],
            ["index", "index-type"],
            "object",
            "unknown",
          ],
          internalPattern: ["#*/**"],
          type: "natural",
        },
      ],
    },
  },
);
