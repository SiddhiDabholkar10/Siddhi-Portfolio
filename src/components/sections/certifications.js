import React from 'react';
import styled from 'styled-components';
import { IconAward } from '@components/icons';

const StyledCertificationsSection = styled.section`
  
  margin: 0 auto;
  
  padding-top: 150px;

  h2 {
    font-size: var(--fz-heading);
    color: var(--lightest-slate);
    margin-bottom: 40px;
    text-align: center;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
  }

  li {
    display: flex;
    flex: 1 1 290px;

    @media (max-width: 480px) {
      flex-basis: 100%;
    }
  }

  a {
    ${({ theme }) => theme.mixins.boxShadow};
    display: flex;
    align-items: center;
    gap: 20px;
    width: 100%;
    padding: 22px 25px;
    border: 1px solid var(--lightest-navy);
    border-radius: var(--border-radius);
    background-color: var(--light-navy);

    &:hover,
    &:focus-visible {
      border-color: var(--green);
      transform: translateY(-5px);

      .name {
        color: var(--green);
      }
    }
  }

  svg {
    flex: none;
    width: 28px;
    height: 28px;
    color: var(--green);
  }

  .name {
    display: block;
    color: var(--lightest-slate);
    font-size: var(--fz-xl);
    font-weight: 600;
    line-height: 1.2;
    transition: var(--transition);
  }

  .issuer {
    display: block;
    margin-top: 4px;
    color: var(--light-slate);
    font-size: var(--fz-md);
  }
`;

const certifications = [
  {
    name: 'Azure Fundamentals',
    issuer: 'Microsoft, AZ-900',
    url: 'https://learn.microsoft.com/en-us/users/siddhidabholkar-3754/credentials/a8af7e312cf4afda',
  },
  {
    name: 'Digital Adoption Training',
    issuer: 'WalkMe',
    url: 'https://drive.google.com/file/d/1t0FeV-dec3cxCA-7G6po3FlL7lOcPTAK/view',
  },
  {
    name: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/db4ca387ff10',
  },
  {
    name: 'IT Security',
    issuer: 'Google, Coursera',
    url: 'https://coursera.org/share/4211c283d8a5de43689a717b78d159d8',
  },
  {
    name: 'Technical Support',
    issuer: 'Google, Coursera',
    url: 'https://coursera.org/share/5ba55191a2969cce663fcfbc5b87c4ca',
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    url: 'https://freecodecamp.org/certification/fcc3a18a7de-b0ee-403f-b22f-2a283053742c/responsive-web-design',
  },
];

const Certifications = () => (
  <StyledCertificationsSection id="certifications">
     <h2 className="numbered-heading" >
        Certifications
      </h2>

    <ul>
      {certifications.map((cert, i) => (
        <li key={i}>
          <a href={cert.url} target="_blank" rel="noopener noreferrer">
            <IconAward />
            <span>
              <span className="name">{cert.name}</span>
              <span className="issuer">{cert.issuer}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </StyledCertificationsSection>
);

export default Certifications;