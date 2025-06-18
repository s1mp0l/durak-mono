module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: [
    "@typescript-eslint",
  ],
  rules: {
    // Base rules
    "array-bracket-spacing": [2, "never"],
    "array-element-newline": [2, "consistent"],
    "no-trailing-spaces": 2,
    "comma-spacing": [2, { before: false, after: true }],
    "func-call-spacing": 2,
    "function-call-argument-newline": [2, "consistent"],
    "key-spacing": [2, { mode: "strict" }],
    "operator-linebreak": 2,
    "newline-before-return": 2,
    "no-mixed-operators": 2,
    "arrow-spacing": 2,
    "arrow-body-style": [2, "as-needed"],
    "curly": 2,
    "brace-style": [2, "1tbs"],
    "padded-blocks": [
      2,
      {
        blocks: "never",
        classes: "never",
        switches: "never",
      },
    ],
    "max-len": [
      2,
      140,
      2,
      {
        ignoreUrls: true,
        ignoreComments: true,
        ignoreTrailingComments: true,
        ignoreRegExpLiterals: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
        ignorePattern: "^import [^,]+ from |^export | implements | `.{30,}`",
      },
    ],
    "consistent-return": 0,
    "no-multiple-empty-lines": [2, { max: 1 }],
    "comma-dangle": [2, "always-multiline"],
    "semi": [2, "always"],
    "arrow-parens": [2, "always"],
    "quotes": [2, "double"],
    "space-before-function-paren": [
      2,
      {
        anonymous: "always",
        named: "never",
        asyncArrow: "always",
      },
    ],
    "object-curly-spacing": [2, "always"],
    "eol-last": [2, "always"],
    "indent": [2, 2, { SwitchCase: 1 }],
    "no-nested-ternary": 2,
    "no-unneeded-ternary": [2, { defaultAssignment: false }],
    "no-empty": [2, { allowEmptyCatch: true }],
    "newline-per-chained-call": [2, { ignoreChainWithDepth: 3 }],
    "no-unused-vars": "off", // Disable base rule for TypeScript
    "@typescript-eslint/no-unused-vars": [2, {
      argsIgnorePattern: "^_",
      varsIgnorePattern: "^_",
    }],
    "no-empty-function": [
      2,
      {
        allow: ["methods", "generatorMethods", "getters", "setters", "constructors", "asyncMethods"],
      },
    ],
    "@typescript-eslint/ban-types": 0,
  },
  overrides: [
    // React-specific rules for web3 app
    {
      files: ["apps/web3/**/*.{ts,tsx}"],
      extends: [
        "plugin:react/recommended",
        "plugin:react-hooks/recommended",
      ],
      plugins: ["react", "react-hooks"],
      settings: {
        react: {
          version: "detect",
        },
      },
      rules: {
        "react/prop-types": 0,
        "react/react-in-jsx-scope": 0,
        "react/jsx-closing-tag-location": 2,
        "react/jsx-closing-bracket-location": 2,
        "react/jsx-no-comment-textnodes": 2,
        "react/jsx-no-duplicate-props": 2,
        "react/jsx-props-no-multi-spaces": 2,
        "react/jsx-wrap-multilines": [
          2,
          {
            declaration: "parens-new-line",
            assignment: "parens-new-line",
            return: "parens-new-line",
            arrow: "parens-new-line",
            condition: "parens-new-line",
            logical: "parens-new-line",
            prop: "parens-new-line",
          },
        ],
        "react/jsx-tag-spacing": [
          2,
          {
            closingSlash: "never",
            beforeSelfClosing: "always",
            afterOpening: "never",
            beforeClosing: "never",
          },
        ],
        "react/jsx-curly-brace-presence": [2, { props: "always", children: "always" }],
        "react/jsx-curly-newline": [2, { singleline: "forbid", multiline: "require" }],
        "react/jsx-curly-spacing": [2, { when: "never", children: true }],
        "react/jsx-equals-spacing": [2, "never"],
        "react/jsx-max-depth": [2, { max: 10 }],
        "react/jsx-newline": [2, { prevent: false }],
        "react/jsx-no-useless-fragment": [2, { allowExpressions: true }],
        "react/self-closing-comp": 2,
        "react-hooks/rules-of-hooks": 2,
      },
    },
    // Node.js specific rules for server apps
    {
      files: ["apps/web3-server/**/*.ts", "packages/**/*.ts"],
      env: {
        node: true,
        browser: false,
      },
    },
    // Config files
    {
      files: [".eslintrc.{js,cjs}", "*.config.{js,ts}"],
      env: {
        node: true,
      },
      parserOptions: {
        sourceType: "script",
      },
    },
  ],
};
