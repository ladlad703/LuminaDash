/* eslint-env node */
module.exports = {
  extends: ['stylelint-config-standard', 'stylelint-config-recommended-vue'],
  customSyntax: 'postcss-html',
  rules: {
    'selector-class-pattern': null,
    'keyframes-name-pattern': null,
    'custom-property-pattern': null
  }
};
