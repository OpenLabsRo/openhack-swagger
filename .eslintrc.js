/**
 * @prettier
 */
const path = require("node:path")

module.exports = {
  parser: "@babel/eslint-parser",
  env: {
    browser: true,
    node: true,
    es6: true,
    jest: true,
    "jest/globals": true,
  },
  parserOptions: {
    ecmaFeatures: { jsx: true },
    babelOptions: { configFile: path.join(__dirname, "babel.config.js") },
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:prettier/recommended",
  ],
  plugins: ["react", "import", "jest", "prettier"],
  settings: {
    react: {
      pragma: "React",
      version: "15.0",
    },
  },
  rules: {
    semi: [2, "never"],
    strict: 0,
    quotes: [
      2,
      "double",
      {
        avoidEscape: true,
        allowTemplateLiterals: true,
      },
    ],
    "no-unused-vars": 2,
    "no-multi-spaces": 1,
    camelcase: [
      "error",
      {
        allow: [
          "keep_classnames",
          "keep_fnames",
          "^UNSAFE_",
          "^requestSnippetGenerator_",
          "^JsonSchema_",
          "^curl_",
          "^dom_",
          "^api_",
          "^client_",
          "^grant_",
          "^code_",
          "^redirect_",
          "^spec",
        ],
      },
    ],
    "no-use-before-define": [2, "nofunc"],
    "no-underscore-dangle": 0,
    "no-unused-expressions": 1,
    "comma-dangle": 0,
    "no-console": [
      2,
      {
        allow: ["warn", "error"],
      },
    ],
    // project uses some bind/arrow-in-JSX patterns; lower severity to avoid noisy warnings
    "react/jsx-no-bind": 0,
    "react/jsx-no-target-blank": 2,
    "react/display-name": 0,
    "import/no-extraneous-dependencies": 2,
    "react/jsx-filename-extension": 2,
  },
}
