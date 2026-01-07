module.exports = {
  prefix: '--o-',
  output: '../themes/',
  themeMap: [
    {
      valueKey: 'light',
      name: 'u.light',
    },
    {
      valueKey: 'dark',
      name: 'u.dark',
    },
  ],
  codeSnippetsFile: '../code-snippets/u.token.code-snippets',
  defaultTheme: 'light',
  defaultThemeName: 'u',
  tokenFile: ['../tokens/openubmc-token.json'],
};

