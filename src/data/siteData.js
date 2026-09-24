/* ═══════════════════════════════════════════════════════════════
   GYAN CINEART — Central Site Data
   Single source of truth for content, navigation, and portfolio data.
   ═══════════════════════════════════════════════════════════════ */

export const siteData = {
  brand: {
    name: 'GYAN CINEART',
    tagline: 'FILM PRODUCTION SERVICES',
    heroStatement: ['STORIES', 'BEYOND', 'BORDERS'],
    heroSub: 'Film Production · Cinematography · Direction',
    heroTagline: 'Turning Ideas into Stories That Inspire',
    locations: 'Sydney (SYD) & Kathmandu (KTM)',
  },

  hero: {
    image: '/images/hero.webp',
    alt: 'Film production behind the scenes — cinematic lighting on set',
  },

  nav: [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'SERVICES', path: '/services' },
    { label: 'PORTFOLIO', path: '/portfolio' },
    { label: 'BLOG', path: '/blog' },
    { label: 'CONTACT', path: '/contact' },
  ],

  services: [
    {
      id: 'preproduction',
      number: '01',
      title: 'Pre-Production',
      description:
        'Script development, visual storyboarding, budgeting, casting, and cross-border location scouting across Australia and Nepal.',
    },
    {
      id: 'production',
      number: '02',
      title: 'Production',
      description:
        'World-class on-set cinematography, ARRI/RED camera execution, lighting design, and creative direction in any environment.',
    },
    {
      id: 'post-production',
      number: '03',
      title: 'Post-Production',
      description:
        'Precision editorial montage, DaVinci Resolve color grading, VFX compositing, and Dolby Atmos audio mastering.',
    },
    {
      id: 'talent-crew',
      number: '04',
      title: 'Talent & Crew Support',
      description:
        'Connecting international productions with seasoned cinematographers, local fixers, and technical crews in Sydney and Kathmandu.',
    },
    {
      id: 'marketing-distribution',
      number: '05',
      title: 'Marketing & Distribution',
      description:
        'Strategic festival submissions, trailer production, theatrical delivery, and international digital distribution.',
    },
  ],

  stats: [
    {
      id: 'experience',
      value: '10+',
      label: 'YEARS EXPERIENCE',
    },
    {
      id: 'projects',
      value: '25+',
      label: 'PROJECTS COMPLETED',
    },
    {
      id: 'awards',
      value: '12+',
      label: 'AWARDS & NOMINATIONS',
    },
    {
      id: 'collaborations',
      value: 'GLOBAL',
      label: 'COLLABORATIONS',
    },
  ],

  projects: [
    {
      id: 'prakash',
      number: '01',
      title: 'Prakash (2021)',
      role: 'Associate Director',
      category: 'Feature Film · Social Drama',
      director: 'Dinesh Raut',
      producer: 'Mahendra Adhikari / Binish Entertainment',
      location: 'Jumla, Karnali, Nepal',
      description:
        'A critically acclaimed social drama following a young man from a remote Himalayan village who dreams of becoming a teacher, combating corruption and systemic barriers.',
      impact:
        'Official Selection across major international festivals. Celebrated for raw neorealist cinematography in harsh high-altitude terrain.',
      image: '/images/prakash-real.webp',
      imagePosition: 'top center',
      alt: 'Prakash (2021) — Associate Director Gyan Thapa on location in Jumla',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'heart-in-a-box',
      number: '02',
      title: 'Heart in a Box',
      role: 'Filmmaker & Cinematographer',
      category: 'Documentary · Medical Science',
      director: 'Gyan Thapa',
      location: 'St Vincent’s Hospital, Sydney',
      description:
        'Chronicles the groundbreaking journey of A/Prof. Kumud Dhital, pioneering Cardiothoracic and Transplant Surgeon at St Vincent’s Hospital Sydney, known for transformative heart transplantation from DCD donors.',
      impact:
        'Deep emotional narrative bridging cutting-edge surgical science with human triumph.',
      image: '/images/heart-in-a-box-real.webp',
      alt: 'Documentary Heart in a Box — St Vincent’s Hospital Sydney',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'multimatte',
      number: '03',
      title: 'Multimatte Creative',
      role: 'Creative Director',
      category: 'Commercial · Virtual Production',
      director: 'Gyan Thapa',
      location: 'Sydney, Australia',
      description:
        'Leading artistic vision, high-tech virtual productions, storytelling, and post-production for high-impact commercial brands and visual media.',
      impact:
        'Pioneered real-time in-camera visual effects and immersive digital backdrops.',
      image: '/images/multimatte-real.webp',
      alt: 'Creative Direction at Multimatte — Virtual Production Studio',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'silence-between-us',
      number: '04',
      title: 'Silence Between Us',
      role: 'Director of Photography',
      category: 'Feature Film',
      director: 'Independent Production',
      location: 'Nepal & Australia',
      description:
        'An intimate exploration of unsaid emotional distance between generations across diaspora communities.',
      impact: 'Atmospheric natural lighting and slow-cinema pacing.',
      image: '/images/hero.webp',
      alt: 'Silence Between Us — Feature Film',
      link: '/portfolio',
      featured: false,
    },
  ],

  values: [
    {
      title: 'Quality',
      tagline: 'Excellence in Every Frame',
      description:
        'Uncompromising cinematic standards, from 8K RAW acquisition to meticulously calibrated grading suites.',
    },
    {
      title: 'Reliability',
      tagline: 'Rock-Solid Execution',
      description:
        'Dependable cross-continental production management, ensuring deadlines and budgets are rigorously met.',
    },
    {
      title: 'Availability',
      tagline: 'Global Readiness',
      description:
        'Agile crews stationed in Sydney and Kathmandu, ready to deploy for international shoots worldwide.',
    },
  ],

  blog: [
    {
      id: 'cinematography-jumla',
      title: 'Cinematography in Harsh Terrain: Filming Prakash in Jumla',
      category: 'Behind The Lens',
      date: 'Aug 2026',
      readTime: '5 min read',
      excerpt:
        'Navigating sub-zero temperatures and high-altitude logistics to capture neorealist Himalayan imagery using compact cinema rigs.',
      image: '/images/prakash-real.webp',
      link: '/blog',
    },
    {
      id: 'virtual-production-future',
      title: 'The Rise of Virtual Production: In-Camera VFX Workflows',
      category: 'Tech & Craft',
      date: 'Jul 2026',
      readTime: '6 min read',
      excerpt:
        'How real-time LED volumes and Unreal Engine are transforming commercial storytelling at Multimatte Sydney.',
      image: '/images/multimatte-real.webp',
      link: '/blog',
    },
    {
      id: 'medical-documentary-ethics',
      title: 'Directing Heart in a Box: Emotion in Clinical Spaces',
      category: 'Directing Craft',
      date: 'Jun 2026',
      readTime: '4 min read',
      excerpt:
        'Balancing medical precision with profound human drama while documenting pioneering heart transplantation surgeries.',
      image: '/images/heart-in-a-box-real.webp',
      link: '/blog',
    },
  ],

  collaboration: {
    headline: ['AUSTRALIA', '& NEPAL.'],
    subheadline: 'Bridging Creativity Across Borders',
    description:
      'Bridging creative talent and cinematic resources between Sydney and Kathmandu to create powerful visual stories for global screens.',
    locations: [
      { city: 'Sydney', code: 'SYD', country: 'Australia', role: 'Commercial & Post Hub' },
      { city: 'Kathmandu', code: 'KTM', country: 'Nepal', role: 'Feature & Location Hub' },
    ],
    image: '/images/project-01.webp',
    imageAlt: 'International film production route between Sydney and Kathmandu',
  },

  contact: {
    heading: "LET'S CREATE SOMETHING AMAZING.",
    subheading:
      "Have a project in mind? We'd love to hear about it. Let's create powerful stories together.",
    phone: '+61 492 368 193',
    phoneHours: 'Available Mon - Fri (9AM - 6PM AEST)',
    email: 'info@gyancineart.com',
    emailResponse: 'We aim to reply within 24 hours.',
    location: 'SYD and KTM',
    locationDetail: 'We work across Australia, Nepal, and worldwide.',
  },

  social: [
    { name: 'Instagram', url: 'https://instagram.com/gyancineart' },
    { name: 'Facebook', url: 'https://facebook.com/gyancineart' },
    { name: 'X', url: 'https://x.com/gyancineart' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
  ],
};
