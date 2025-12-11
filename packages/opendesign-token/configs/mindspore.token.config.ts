module.exports = {
  prefix: '--o-',
  output: '../themes/',
  themeMap: [
    {
      valueKey: 'light',
      name: 'm.light',
    },
    {
      valueKey: 'dark',
      name: 'm.dark',
    },
  ],
  codeSnippetsFile: '../code-snippets/m.token.code-snippets',
  defaultTheme: 'light',
  defaultThemeName: 'm',
  tokenFile: ['../tokens/mindspore-token.json'],
};
