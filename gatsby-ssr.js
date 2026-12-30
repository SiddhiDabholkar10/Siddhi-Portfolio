/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

const React = require('react');

// Applies a saved light mode before the first paint, so the page doesn't flash
// dark first. The key must match src/hooks/useTheme.js.
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}`;

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    React.createElement('script', {
      key: 'theme',
      dangerouslySetInnerHTML: { __html: themeScript },
    }),
  ]);
};
