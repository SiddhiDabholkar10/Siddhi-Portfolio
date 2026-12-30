import { useStaticQuery, graphql } from 'gatsby';

// Path to the resume PDF, or an empty string when the file isn't in /static
const useResume = () => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          resume
        }
      }
    }
  `);

  return site.siteMetadata.resume;
};

export default useResume;
