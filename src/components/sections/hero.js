import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: centre;
  min-height: 100vh;
  padding: calc(var(--nav-height) + clamp(35px, 11vh, 90px)) 0 60px;

  /* The stagger is for the intro only, not for theme changes */
  > div {
    transition-property: opacity, transform;
  }

  h1 {
    margin: 0 0 30px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 20px 2px;
    }
  }

  h3 {
    margin-top: 5px;
    color: var(--slate);
    line-height: 1.1;
    text-align: center;
    text-wrap: balance;
  }

  p {
    margin: 25px auto 0;
    max-width: 820px;
    text-align: center;
  }

  .hero-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    margin-top: 40px;

    a {
      ${({ theme }) => theme.mixins.bigButton};
    }
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const one = <h1>Hi, my name is</h1>;
  const two = <h2 className="big-heading">Siddhi Dabholkar</h2>;
  const three = (
    <h3 className="medium2-heading">
      I build software and data tools that business teams can trust.
    </h3>
  );
  const four = (
    <p>
      I'm a Software Engineer with a <strong>Master's in Computer Science</strong> and{' '}
      <strong>3 years of experience</strong> building scalable web applications, backend systems,
      and intelligent software solutions. I'm particularly strong in Java, Python, JavaScript,
      backend development, cloud-based applications, and applied AI. I enjoy solving complex
      problems and building software that is reliable, efficient, and user-focused.
    </p>
  );
  const five = (
    <div className="hero-links">
      <a href="#jobs">See my work</a>
    </div>
  );
  const items = [one, two, three, four, five];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
