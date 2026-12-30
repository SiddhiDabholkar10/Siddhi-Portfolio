import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion, useResume } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: centre;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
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
  }

  p {
    margin: 20px 0 0;
    max-width: 100%;
    text-align: center;
  }

  strong {
    color: var(--lightest-slate);
    font-weight: 500;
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
  const resume = useResume();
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
      I'm a software engineer with <strong>3 years of experience</strong> in healthcare, finance and
      enterprise software. I've cut a <strong>three-hour process to 25 minutes</strong>, reduced{' '}
      <strong>support requests by 45%</strong>, and built monitoring for a nightly update of{' '}
      <strong>12 healthcare datasets</strong>.
    </p>
  );
  const five = (
    <div className="hero-links">
      <a href="#projects">See my work</a>
      {resume && (
        <a href={resume} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      )}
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
