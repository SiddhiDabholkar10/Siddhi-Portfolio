import { css } from 'styled-components';

// The two light looks. To switch, change the name on the "palette" line below.
const palettes = {
  // Warm stone
  stone: {
    page: '#e2e5da',
    pageRgb: '226, 229, 218',
    card: '#f5f7f0',
    border: '#c0c7b7',
    deep: '#cbcfc2',
    muted: '#8a9285',
    text: '#3c4a4a',
    strongText: '#303e42',
    shadowRgb: '40, 50, 40',
  },
  // Pale grey with a hint of green
  sage: {
    page: '#dae6dd',
    pageRgb: '218, 230, 221',
    card: '#f0f6f1',
    border: '#b4c8bb',
    deep: '#c3d2c8',
    muted: '#7d9488',
    text: '#34494a',
    strongText: '#2a3e42',
    shadowRgb: '20, 50, 50',
  },
};

const palette = palettes.stone;

// Also colors the browser bar on phones, see src/hooks/useTheme.js
export const lightBackground = palette.page;

/**
 * Light mode is the dark theme in daylight: one color across the whole page, the
 * same navy for text and buttons, and one green accent. The variable names come
 * from the dark theme, so here "navy" is the page background and "slate" is text.
 */
const LightMode = css`
  html[data-theme='light'] {
    color-scheme: light;

    --dark-navy: ${palette.deep};
    --navy: ${palette.page};
    --light-navy: ${palette.card};
    --lightest-navy: ${palette.border};
    --navy-shadow: rgba(${palette.shadowRgb}, 0.3);
    --dark-slate: ${palette.muted};
    --slate: ${palette.text};
    --light-slate: ${palette.strongText};
    --lightest-slate: #0a192f;
    --white: #0a192f;
    --green: #045a37;
    --green-tint: rgba(4, 90, 55, 0.1);
    --green-line: rgba(4, 90, 55, 0.5);
    --nav-background: rgba(${palette.pageRgb}, 0.88);

    --button-background: #0a192f;
    --button-hover: #17335f;
    --button-text: ${palette.card};
    --button-border: #0a192f;
    --tab-background: #0a192f;
    --tab-text: ${palette.card};

    --shadow-rest: 0 1px 2px rgba(${palette.shadowRgb}, 0.08), 0 10px 24px -14px var(--navy-shadow);
    --shadow-raised: 0 2px 4px rgba(${palette.shadowRgb}, 0.1),
      0 24px 44px -16px rgba(${palette.shadowRgb}, 0.45);
    --shadow-glow: 0 12px 24px -10px rgba(10, 25, 47, 0.5);
  }
`;

export default LightMode;
