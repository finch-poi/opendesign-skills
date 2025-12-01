module.exports = {
  prefix: '--o-',
  output: '../themes/openGauss',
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
  codeSnippetsFile: '../themes/openGauss/openGauss.token.code-snippets',
  defaultTheme: 'light',
  tokenFile: ['../tokens/opengauss-token.json'],
};
