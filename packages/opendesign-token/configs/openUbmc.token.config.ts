module.exports = {
  prefix: '--o-',
  output: '../themes/openUBMC',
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
  codeSnippetsFile: '../themes/openUBMC/openUBMC.token.code-snippets',
  defaultTheme: 'light',
  tokenFile: ['../tokens/openubmc-token.json'],
};

