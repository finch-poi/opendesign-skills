module.exports = {
  prefix: '--o-',
  output: '../themes/',
  themeMap: [
    {
      valueKey: 'light',
      name: 'g.light',
    },
    {
      valueKey: 'dark',
      name: 'g.dark',
    },
  ],
  codeSnippetsFile: '../code-snippets/g.token.code-snippets',
  defaultTheme: 'light',
  defaultThemeName: 'g',
  tokenFile: ['../tokens/opengauss-token.json'],
};
