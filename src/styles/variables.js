import { css } from 'styled-components';

const variables = css`
  :root {
    color-scheme: dark;

    --dark-navy: #020c1b;
    --navy: #0a192f;
    --light-navy: #112240;
    --lightest-navy: #233554;
    --navy-shadow: rgba(2, 12, 27, 0.7);
    --dark-slate: #495670;
    --slate: #8892b0;
    --light-slate: #a8b2d1;
    --lightest-slate: #ccd6f6;
    --white: #e6f1ff;
    --green: #32ff7e;
    --green-tint: rgba(50, 255, 126, 0.08);
    --green-line: rgba(50, 255, 126, 0.4);
    --pink: #f57dff;
    --blue: #57cbff;
    --nav-background: rgba(10, 25, 47, 0.8);

    /* Light mode gives these their own colors, see LightMode.js */
    --button-background: transparent;
    --button-hover: var(--green-tint);
    --button-text: var(--green);
    --button-border: var(--green);
    --tab-background: var(--green-tint);
    --tab-text: var(--green);

    --font-sans: 'Calibre', 'Inter', 'San Francisco', 'SF Pro Text', -apple-system, system-ui,
      sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 18px;
    --fz-xl: 20px;
    --fz-xxl: 22px;
    --fz-heading: 32px;

    --border-radius: 8px;

    /* One shadow scale: resting, raised on hover, and a green glow for buttons */
    --shadow-rest: 0 1px 2px rgba(2, 12, 27, 0.4), 0 8px 24px -12px var(--navy-shadow);
    --shadow-raised: 0 2px 4px rgba(2, 12, 27, 0.4), 0 24px 48px -16px rgba(2, 12, 27, 0.9);
    --shadow-glow: 0 8px 24px -8px rgba(50, 255, 126, 0.35);
    --nav-height: 80px;
    --nav-scroll-height: 70px;

    --tab-height: 56px;
    --tab-gap: 8px;
    --tab-width: 160px;

    --easing: cubic-bezier(0.22, 0.8, 0.3, 1);
    --transition: all 0.3s var(--easing);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
