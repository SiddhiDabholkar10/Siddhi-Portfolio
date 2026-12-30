module.exports = {
  email: 'dabholkarsiddhi105@gmail.com',

  socialMedia: [
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/siddhi-dabholkar10/',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/SiddhiDabholkar10',
    },
    {
      name :'GeeksForGeeks',
      url:'https://www.geeksforgeeks.org/user/siddhidabholkar17/'
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/Siddhi_D_10/',
    },
    

  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#jobs',
    },
    {
      name: 'Projects',
      url: '/#projects',
    },
    {
      name: 'Education',
      url: '/#education',
    },
    {
      name: 'Certifications',
      url: '/#certifications',
    },
    {
      name: 'Contact',
      url: '/#contact',
    },
  ],

  // Put this file in the static folder and restart: the Resume buttons then
  // appear in the menu, hero and contact sections. Without it they stay hidden.
  resumeFile: 'Siddhi_Dabholkar_Resume.pdf',

  colors: {
    green: '#64ffda',
    navy: '#0a192f',
    darkNavy: '#020c1b',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
