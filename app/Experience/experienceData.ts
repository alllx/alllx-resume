type ExperienceEntry = {
  title: string;
  company: string;
  location: string;
  period: string;
  projects: string[];
  contributions: string[];
  technologies: string[];
};

export const experienceData: {entries: ExperienceEntry[]} = {
  entries: [
    {
      title: 'Senior Frontend Engineer',
      company: 'Shopify',
      location: 'US, Remote',
      period: '06/2021 - 11/2026',
      projects: ['Shipping'],
      contributions: [
        'Developed new features using React, TypeScript and Redux.',
        'Engineered responsive, cross-browser page layouts for desktop and mobile browsers.',
        'Wrote and maintained unit and integration tests.',
        'Leveraged AI (Codex, Claude) to accelerate development, enhance test coverage, and refine code review.',
      ],
      technologies: [
        'TypeScript',
        'React',
        'Redux',
        'Preact Signals',
        'HTML',
        'CSS',
        'Jest',
        'RTL',
      ],
    },
    {
      title: 'Senior Frontend Engineer',
      company: 'Shopify',
      location: 'Berlin, Germany',
      period: '09/2019 - 06/2021',
      projects: ['Handshake'],
      contributions: [
        'Developed new features using React and TypeScript.',
        'Engineered responsive, cross-browser page layouts for desktop and mobile browsers.',
        'Wrote and maintained unit tests.',
      ],
      technologies: ['TypeScript', 'React', 'HTML', 'CSS', 'Jest'],
    },
    {
      title: 'Lead Frontend Engineer',
      company: 'Loopline-Systems',
      location: 'Berlin, Germany',
      period: '03/2018 - 09/2019',
      projects: ['Agile feedback web app'],
      contributions: [
        'Developed a component library for the agile feedback SPA.',
        'Maintained the Webpack build environment.',
        'Optimized bundle size and caching.',
        'Transferred the codebase from ES6 to TypeScript, improving type safety and extensibility.',
        'Created responsive, cross-browser page layouts for desktop and mobile browsers.',
        'Added unit and end-to-end test coverage.',
      ],
      technologies: [
        'TypeScript',
        'ReactJS',
        'Redux',
        'Styled-Components',
        'Webpack',
        'Jest',
        'Enzyme',
      ],
    },
    {
      title: 'Senior Frontend Engineer',
      company: 'Shoop Germany GmbH',
      location: 'Berlin, Germany',
      period: '10/2015 - 02/2018',
      projects: ['Rewarding portal'],
      contributions: [
        'Rebuilt the web portal using Angular 2.',
        'Created responsive, cross-browser page layouts for desktop and mobile browsers.',
        'Maintained the Webpack build environment.',
        'Added unit and end-to-end test coverage.',
        'Built a mobile app using a shared codebase for web and mobile with Ionic.',
      ],
      technologies: [
        'AngularJS 2',
        'TypeScript',
        'RxJS',
        'Redux/@ngrx',
        'SASS',
        'Pug',
        'Angular-CLI/Webpack',
        'Karma',
        'Protractor',
        'Ionic',
        'Cordova',
        'Autobahn-js',
        'WAMP/WebSocket',
      ],
    },
    {
      title: 'Senior Frontend Developer',
      company: 'Ciklum',
      location: 'Kyiv, Ukraine',
      period: '03/2014 - 06/2015',
      projects: ['SMS broadcasting SPA'],
      contributions: [
        'Developed a single-page application from scratch.',
        'Created responsive, cross-browser page layouts.',
        'Maintained the frontend build environment using Grunt.',
        'Added unit and end-to-end test coverage.',
      ],
      technologies: ['AngularJS', 'LESS', 'Grunt', 'Bower', 'Jasmin', 'Karma', 'Protractor'],
    },
    {
      title: 'Senior Software Engineer (Frontend)',
      company: 'Lohika',
      location: 'Kyiv, Ukraine',
      period: '02/2013 - 03/2014',
      projects: ['Cloud recruiting SPA'],
      contributions: [
        'Extended the functionality of existing ExtJS components.',
        'Created new components and pages.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Ajax', 'JSON', 'ExtJS'],
    },
    {
      title: 'Web Developer',
      company: 'Serena',
      location: 'Kyiv, Ukraine',
      period: '07/2012 - 02/2013',
      projects: ['Requirements Manager'],
      contributions: [
        'Rebuilt the web app using BackboneJS and RequireJS.',
        'Created responsive, cross-browser page layouts.',
      ],
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'jQuery',
        'Ajax',
        'JSON',
        'BackboneJS',
        'UnderscoreJS',
        'RequireJS',
      ],
    },
    {
      title: 'Software Engineer (Frontend)',
      company: 'Lohika',
      location: 'Kyiv, Ukraine',
      period: '06/2008 - 07/2012',
      projects: ['LOVEFiLM', 'Andaman LeapSpot webapp'],
      contributions: [
        'Created a single-page app from scratch for renting video content.',
        'Built custom JavaScript components using object inheritance (OOP).',
        'Created responsive, cross-browser page layouts.',
      ],
      technologies: ['HTML 5', 'CSS 3', 'JavaScript', 'jQuery', 'Ajax', 'JSON', 'RequireJS'],
    },
  ],
};
