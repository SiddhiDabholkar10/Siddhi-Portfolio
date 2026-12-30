import React from 'react';
import styled from 'styled-components';
import { useTheme } from '@hooks';
import { IconMoon, IconSun } from '@components/icons';

const StyledToggle = styled.button`
  ${({ theme }) => theme.mixins.flexCenter};
  flex: none;
  width: 44px;
  height: 44px;
  margin-left: 10px;
  padding: 0;
  border-radius: 50%;
  background-color: transparent;
  color: var(--lightest-slate);
  transition: var(--transition);

  svg {
    width: 20px;
    height: 20px;
    transition: transform 0.4s var(--easing);
  }

  &:hover,
  &:focus-visible {
    background-color: var(--green-tint);
    color: var(--green);

    svg {
      transform: rotate(25deg);
    }
  }

  /* Sits next to the menu button once the links are hidden */
  @media (max-width: 1000px) {
    margin-right: 15px;
    margin-left: auto;
  }
`;

const ThemeToggle = () => {
  const [theme, toggleTheme] = useTheme();
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <StyledToggle type="button" onClick={toggleTheme} aria-label={label} title={label}>
      {theme === 'dark' ? <IconSun /> : <IconMoon />}
    </StyledToggle>
  );
};

export default ThemeToggle;
