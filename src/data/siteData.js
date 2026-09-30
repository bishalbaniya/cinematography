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
    image: '/images/hero.jpeg',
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
      image: '/images/hero.jpeg',
      alt: 'Silence Between Us — Feature Film',
      link: '/portfolio',
      featured: false,
    },
  ],

  people: [
    {
      id: 'gyan-thapa',
      name: 'Gyan Thapa',
      role: 'Director & Cinematographer',
      titleRole: 'Founder / Associate Director / DP',
      department: 'Direction & Cinematography',
      location: 'Sydney (SYD) & Kathmandu (KTM)',
      experience: '10+ Years',
      image: '/images/team-gyan.webp',
      alt: 'Gyan Thapa — Director and Cinematographer at Gyan CineArt',
      shortBio:
        'Visionary filmmaker and cinematographer bridging Nepal and Australia, dedicated to authentic human narratives, high-altitude cinema, and cutting-edge virtual production.',
      fullBio:
        'Gyan Thapa is an award-winning filmmaker and Director of Photography whose work spans feature films, documentaries, and pioneering commercial productions. Having lensed projects in the extreme, sub-zero heights of Jumla, Karnali for the acclaimed feature film Prakash, as well as high-stakes clinical surgeries for the medical documentary Heart in a Box at St Vincent’s Hospital Sydney, Gyan seamlessly marries technical rigour with profound emotional sensitivity. He also champions real-time virtual production and in-camera VFX workflows at Multimatte Sydney.',
      philosophy:
        'Every lens choice and shadow placement is an emotional decision. We do not just record reality—we sculpt how the audience feels inside the moment.',
      disciplines: [
        'Feature Film Direction',
        'Cinematography (ARRI / RED)',
        'High-Altitude Himalayan Filming',
        'Virtual Production & In-Camera VFX',
        'Documentary Storytelling',
      ],
      gear: [
        'ARRI Alexa Mini LF & Supreme Primes',
        'RED V-Raptor 8K VV Large Format',
        'Cooke Anamorphic /i Full Frame Plus',
        'DJI Ronin 2 & Master Wheels Control',
        'Easyrig Vario 5 with Cinema 3 Vest',
      ],
      selectedWorks: [
        { title: 'Prakash (2021)', role: 'Associate Director', type: 'Feature Film' },
        { title: 'Heart in a Box', role: 'Filmmaker & DP', type: 'Documentary' },
        { title: 'Multimatte Creative', role: 'Creative Director', type: 'Virtual Production' },
        { title: 'Silence Between Us', role: 'Director of Photography', type: 'Feature Film' },
      ],
      awards: [
        'Official Selection — Major International Film Festivals (Prakash)',
        'Best Cinematography Nominee — Independent Doc Showcase',
        'Pioneer in Virtual Production — Multimatte Studio Sydney',
      ],
    },
    {
      id: 'manoj-adhikari',
      name: 'Manoj Adhikari',
      role: 'Executive Producer',
      titleRole: 'Head of Production & International Co-Productions',
      department: 'Production & Logistics',
      location: 'Kathmandu & Sydney',
      experience: '12+ Years',
      image: '/images/team-manoj.webp',
      alt: 'Manoj Adhikari — Executive Producer at Gyan CineArt',
      shortBio:
        'Veteran film producer spearheading complex cinematic productions, festival campaigns, and cross-border logistics across Nepal and international hubs.',
      fullBio:
        'Manoj Adhikari is a prolific producer and creative strategist at Gyan CineArt. Instrumental in orchestrating the nationwide and international festival circuit release of Prakash (2021), Manoj manages multi-departmental film crews, location access in remote Himalayan terrains, co-financing structures, and international theatrical distribution pipelines.',
      philosophy:
        'Production is not just about spreadsheets and call sheets—it is about creating an unshakeable ecosystem where directors and cinematographers can take creative risks.',
      disciplines: [
        'Executive Film Production',
        'Cross-Border Co-Production Financing',
        'Himalayan Expedition Logistics & Safety',
        'International Festival Distribution Strategy',
        'Commercial & Feature Line Producing',
      ],
      gear: [
        'Movie Magic Scheduling & Budgeting Systems',
        'DaVinci Resolve Production Management Suite',
        'Satellite Communications (SatCom) Expedition Comms',
        'International Filming Permits & Drone Clearances',
      ],
      selectedWorks: [
        { title: 'Prakash (2021)', role: 'Producer', type: 'Feature Film' },
        { title: 'Binish Entertainment Collaborations', role: 'Executive Producer', type: 'Co-Production' },
        { title: 'Cross-Border Himalayan Commercials', role: 'Line Producer', type: 'Commercial' },
      ],
      awards: [
        'National Film Award Nominee — Best Feature Film Producer',
        'Box Office & Critical Acclaim Circuit (Prakash)',
      ],
    },
    {
      id: 'bibek-khadka',
      name: 'Bibek Khadka',
      role: 'Director of Photography',
      titleRole: 'Cinematographer & Lighting Designer',
      department: 'Cinematography & Gaffer',
      location: 'Kathmandu, Nepal',
      experience: '8+ Years',
      image: '/images/team-bibek.webp',
      alt: 'Bibek Khadka — Cinematographer & Lighting Specialist',
      shortBio:
        'Master of lighting design and cinematic texture, specializing in naturalistic illumination, high-contrast chiaroscuro, and agile camera movement.',
      fullBio:
        'Bibek Khadka is an accomplished cinematographer celebrated for his painterly approach to light and shadow. Having collaborated on numerous commercials, narrative short films, and music videos across South Asia, Bibek brings an instinctive understanding of organic lighting, anamorphic glass character, and kinetic camera movement.',
      philosophy:
        'The best lighting is invisible—it feels like nature itself breathed light into the scene to tell the actor’s secret.',
      disciplines: [
        'Naturalistic Lighting & Chiaroscuro Design',
        'Anamorphic & Vintage Glass Texturing',
        'Steadicam & Gimbal Dynamic Movement',
        'Color-Accurate Exposure & Sensor Calibration',
        'Commercial Narrative Cinematography',
      ],
      gear: [
        'ARRI SkyPanel X & Orbiter LED Systems',
        'Aputure Electro Storm CS15 & XT26',
        'Zeiss Master Anamorphic Primes',
        'Ready Rig GS + ProArm Support',
        'Teradek Bolt 4K Zero-Delay Wireless',
      ],
      selectedWorks: [
        { title: 'Whispers of the Wind', role: 'Director of Photography', type: 'Narrative Short' },
        { title: 'Kathmandu Dusk', role: 'Director of Photography', type: 'Music Video' },
        { title: 'Ethereal Horizons Brand Film', role: 'Lead Cinematographer', type: 'Commercial' },
      ],
      awards: [
        'Best Cinematography — National Independent Shorts',
        'Excellence in Lighting Award — Commercial Media Guild',
      ],
    },
    {
      id: 'surya-shahi',
      name: 'Surya Shahi',
      role: 'Film Director',
      titleRole: 'Narrative Director & Screenwriter',
      department: 'Direction & Screenwriting',
      location: 'Jumla & Kathmandu',
      experience: '9+ Years',
      image: '/images/team-surya.webp',
      alt: 'Surya Shahi — Film Director & Visual Storyteller',
      shortBio:
        'Acclaimed director recognized on the international festival circuit for raw, poetic cinema exploring remote cultures and heartfelt human resilience.',
      fullBio:
        'Surya Shahi is an internationally recognized film director whose cinematic voice stems from the rugged landscapes of Karnali. His films have traveled to premier world film festivals, drawing acclaim for their authentic local perspectives, non-professional casting intimacy, and lyrical visual pacing. At Gyan CineArt, Surya directs impactful docufilms and character-driven narrative cinema.',
      philosophy:
        'Silence is often the loudest sound in cinema. When you trust the landscape and the face of an actor, the truth needs no decoration.',
      disciplines: [
        'Auteur Narrative Directing',
        'Indigenous Community & Culture Storytelling',
        'Scriptwriting & Visual World-Building',
        'Non-Actor Casting & Authentic Performance',
        'Slow Cinema & Neorealist Aesthetics',
      ],
      gear: [
        'SmallHD Cine 13 High-Bright Director Monitor',
        'Sound Devices 833 8-Channel Field Recorder',
        'Blackmagic Cinema 6K Full Frame Rig',
        'Cooke Speed Panchro Classic Primes',
      ],
      selectedWorks: [
        { title: 'Songs of the High Pass', role: 'Director & Screenwriter', type: 'Short Film' },
        { title: 'Echoes from Jumla', role: 'Director', type: 'Documentary' },
        { title: 'Children of the Snow', role: 'Director', type: 'Festival Feature' },
      ],
      awards: [
        'Official Selection & Special Jury Award — Venice Film Festival (Critics’ Week)',
        'Locarno Open Doors Residency & Grant Winner',
        'Busan International Film Festival Asian Cinema Fund',
      ],
    },
    {
      id: 'sushant-shrestha',
      name: 'Sushant Shrestha',
      role: 'Senior Colorist',
      titleRole: 'Colorist & Post Supervisor',
      department: 'Post-Production & Look Design',
      location: 'Sydney (SYD) & Remote',
      experience: '8+ Years',
      image: '/images/team-sushant.webp',
      alt: 'Sushant Shrestha — Senior Colorist & Post-Production Supervisor',
      shortBio:
        'Certified DaVinci Resolve colorist crafting tailored cinematic look-up tables (LUTs), print film emulation, and Dolby Vision HDR masters.',
      fullBio:
        'Sushant Shrestha is a specialist in visual finishing and look development. Bridging technical color science with aesthetic mood, Sushant has calibrated and graded award-winning features, music videos, and commercial advertisements. His grading suite in Sydney is calibrated for DCI-P3 theatrical and Rec.709/HDR broadcast standards.',
      philosophy:
        'Color grading is the final rewrite of the cinematography. It directs the viewer’s subconscious eye and cements the film’s atmospheric soul.',
      disciplines: [
        'DaVinci Resolve Studio Color Grading',
        'Kodak 2383 / Fuji 3513 Print Film Emulation',
        'Dolby Vision & HDR10+ Theatrical Mastering',
        'ACES Color Managed Production Workflows',
        'Subtle Film Grain & Organic Halation Modeling',
      ],
      gear: [
        'DaVinci Resolve Advanced Hardware Panel',
        'Sony BVM-HX310 4K HDR Reference Master Monitor',
        'Apple Pro Display XDR Reference Suite',
        'Mac Studio M2 Ultra (192GB Unified Memory)',
      ],
      selectedWorks: [
        { title: 'Prakash (2021)', role: 'Digital Intermediate Colorist', type: 'Feature Film' },
        { title: 'Heart in a Box', role: 'Lead Colorist (HDR Master)', type: 'Documentary' },
        { title: 'Sydney Fashion Week Global Commercial', role: 'Finishing Colorist', type: 'Commercial' },
      ],
      awards: [
        'Official Selection — Australian Colorists Guild Showcase',
        'Certified Blackmagic Design DaVinci Resolve Master Trainer',
      ],
    },
  ],

  approach: [
    {
      step: '01',
      title: 'Concept & Creative Vision',
      desc: 'Deep-dive story sessions, narrative moodboards, visual treatment, and cinematic concept development tailored to audience resonance.',
    },
    {
      step: '02',
      title: 'Pre-Production & Logistics',
      desc: 'Cross-border location scouting across Nepal and Australia, cast curation, technical shotlisting, and rigorous scheduling.',
    },
    {
      step: '03',
      title: 'Production & Acquisition',
      desc: 'Precision on-set cinematography with high-end ARRI/RED cinema packages, meticulous lighting design, and agile field directing.',
    },
    {
      step: '04',
      title: 'Post-Production & Finishing',
      desc: 'Paced narrative editing, DaVinci Resolve color grading, Dolby Atmos sound design, and custom score integration.',
    },
    {
      step: '05',
      title: 'Final Delivery & Distribution',
      desc: 'Theatrical DCP mastering, HDR streaming deliverables, festival strategy, and high-impact social trailer packages.',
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
