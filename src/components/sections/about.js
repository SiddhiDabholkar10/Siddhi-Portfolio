import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  .lead {
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
  }

  strong {
    color: var(--lightest-slate);
    font-weight: 500;
  }
`;
const StyledSkills = styled.table`
  width: 100%;
  margin-top: 60px;
  border-collapse: collapse;
  text-align: left;

  caption {
    margin-bottom: 15px;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
    font-weight: 600;
    text-align: left;
  }

  tr {
    border-top: 1px solid var(--lightest-navy);
    transition: var(--transition);

    &:last-of-type {
      border-bottom: 1px solid var(--lightest-navy);
    }

    &:hover {
      background-color: var(--light-navy);
    }
  }

  th,
  td {
    padding: 14px 15px;
    vertical-align: baseline;
  }

  th {
    width: 34%;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    font-weight: 400;
  }

  td {
    color: var(--light-slate);
    font-size: var(--fz-lg);
  }

  /* On phones each group sits above its tools */
  @media (max-width: 600px) {
    th,
    td {
      display: block;
      width: 100%;
      padding: 12px 0 0;
    }

    td {
      padding: 4px 0 12px;
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--green);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--green);
      top: 14px;
      left: 14px;
      z-index: -1;
    }
  }
`;

const skills = [
  ['Programming languages', 'Python, Java, JavaScript, C#, SQL'],
  ['Web development', 'React, Spring Boot, .NET Core, Flask, FastAPI'],
  ['Data and reporting', 'PostgreSQL, SQL Server, Redis, Power BI'],
  ['Artificial intelligence', 'LangGraph, LangChain, Pinecone, AI search (RAG)'],
  ['Cloud and delivery', 'AWS, Docker, GitHub Actions'],
  ['Business systems', 'Salesforce, Dynamics 365, JD Edwards, ServiceNow, WalkMe'],
];

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p className="lead">
              I'm Siddhi, a software engineer who enjoys finding out why something is broken almost
              as much as fixing it.
            </p>

            <p>
              I started at <strong>LTIMindtree</strong>, building step-by-step guidance inside the
              systems that sales and billing teams used every day. Running test calls with more than
              50 billing staff at a time taught me that good software starts with how people
              actually work.
            </p>

            <p>
              Since then I've worked on credit management software at <strong>Bectran</strong> and
              nursing home data at <strong>Helios Healthcare Advisors</strong>, where the numbers
              have to be right before anyone makes a decision with them.
            </p>

            <p>
              Outside work, I'm building <strong>PaperPilot</strong>, an AI research assistant that
              checks its own sources, and <strong>SmartApplicationBot</strong>, a job tracker that
              updates itself by reading email.
            </p>
          </div>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/GradPhoto.jpeg"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Headshot"
            />
          </div>
        </StyledPic>
      </div>

      <StyledSkills>
        <caption>What I work with</caption>
        <tbody>
          {skills.map(([group, tools]) => (
            <tr key={group}>
              <th scope="row">{group}</th>
              <td>{tools}</td>
            </tr>
          ))}
        </tbody>
      </StyledSkills>
    </StyledAboutSection>
  );
};

export default About;
