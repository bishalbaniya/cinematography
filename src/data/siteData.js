/* ─── Site-wide content data ───
   All content is centralized here.
   Replace images/text here without touching components. */

export const siteData = {
  brand: {
    name: 'GYAN CINEART',
    tagline: 'FILM PRODUCTION SERVICES',
    heroStatement: ['STORIES', 'BEYOND', 'BORDERS'],
    heroSub: 'Film Production & Cinematography',
    heroTagline: 'Turning Ideas into Stories That Inspire',
    impactStatement: 'From Vision to Screen, We Create Impact.',
  },

  hero: {
    image: '/images/hero.jpg',
    alt: 'Film production behind the scenes — cinematic lighting on set',
  },

  services: [
    {
      id: 'preproduction',
      title: 'Preproduction',
      description: 'Script development, storyboarding, location scouting, casting, budgeting and scheduling — laying the creative and logistical groundwork for every project.',
    },
    {
      id: 'production',
      title: 'Production',
      description: 'On-set cinematography, directing, sound recording and crew management — bringing the vision to life with precision and artistry.',
    },
    {
      id: 'post-production',
      title: 'Post Production',
      description: 'Editing, color grading, sound design, VFX and final mastering — shaping raw footage into a polished cinematic experience.',
    },
    {
      id: 'talent-crew',
      title: 'Talent & Crew Support',
      description: 'Connecting productions with skilled filmmakers, actors, cinematographers and crew across Nepal and Australia.',
    },
    {
      id: 'marketing-distribution',
      title: 'Marketing & Distribution',
      description: 'Festival strategy, promotional materials, digital distribution and audience engagement — getting your story seen by the world.',
    },
  ],

  projects: [
    {
      id: 'silence-between-us',
      number: '01',
      title: 'Silence Between Us',
      category: 'Feature Film',
      year: '',
      image: '/images/hero.jpg',
      alt: 'Silence Between Us — feature film production still',
      link: '/work',
      aspect: 'wide',
    },
    {
      id: 'family-matter',
      number: '02',
      title: 'Family Matter',
      category: 'Feature Film · Post-Production',
      year: '',
      image: '/images/project-01.jpg',
      alt: 'Family Matter — cinematic landscape',
      link: '/work',
      aspect: 'wide',
    },
    {
      id: 'the-last-shepherd',
      number: '03',
      title: 'The Last Shepherd',
      category: 'Documentary · Production',
      year: '',
      image: '/images/project-02.jpg',
      alt: 'The Last Shepherd — documentary production still',
      link: '/work',
      aspect: 'standard',
    },
  ],

  values: [
    {
      title: 'Quality',
      description: 'Excellence in every frame.',
    },
    {
      title: 'Reliability',
      description: 'Well-managed and dependable.',
    },
    {
      title: 'Availability',
      description: 'On-time, when you need us.',
    },
  ],

  stats: [
    { value: 'XX+', label: 'Film Credits' },
    { value: 'XX+', label: 'Projects Completed' },
    { value: 'XX+', label: 'Awards & Recognitions' },
  ],

  storiesImage: '/images/project-01.jpg',
  storiesImageAlt: 'Cinematic landscape — mountains and mist',

  collaboration: {
    headline: ['Australia', '& Nepal.'],
    subheadline: 'Bridging Creativity Across Borders',
    description: 'Bridging creativity and resources between Australia and Nepal to create powerful stories for the world.',
    locations: [
      { city: 'Sydney', code: 'SYD', country: 'Australia' },
      { city: 'Kathmandu', code: 'KTM', country: 'Nepal' },
    ],
    image: '/images/project-01.jpg',
    imageAlt: 'Expansive landscape representing international collaboration',
  },

  contact: {
    phone: '+61 492 368 193',
    email: 'info@gyancineart.com',
    locations: 'Sydney, Australia · Kathmandu, Nepal',
  },

  social: [
    { name: 'Instagram', url: '#' },
    { name: 'Vimeo', url: '#' },
    { name: 'YouTube', url: '#' },
    { name: 'IMDb', url: '#' },
  ],

  nav: [
    { label: 'Work', path: '/work' },
    { label: 'People', path: '/people' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
};
