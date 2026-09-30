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
      role: 'Writer • Director • Filmmaker',
      titleRole: 'Writer • Director • Filmmaker',
      department: 'Direction & Screenwriting',
      location: 'Sydney, NSW, Australia',
      experience: '10+ Years Experience',
      image: '/images/team-gyan.webp',
      alt: 'Gyan Thapa — Writer, Director and Filmmaker',
      labels: [
        'WRITER',
        'DIRECTOR',
        'FILMMAKER',
        'ASSOCIATE DIRECTOR — PRAKASH',
        'SYDNEY & KATHMANDU',
      ],
      shortBio:
        'Sydney-based filmmaker and storyteller passionate about creating emotionally authentic cinema that explores family, migration, identity, and human connection.',
      paragraphs: [
        'Sydney-based filmmaker and storyteller passionate about creating emotionally authentic cinema that explores family, migration, identity, and human connection.',
        'With experience across feature film production and international collaborations, I bring a grounded understanding of both creative and practical filmmaking. My work focuses on intimate, character-driven stories that bridge cultures and generations.',
      ],
      approachTitle: "DIRECTOR'S APPROACH",
      approachText:
        'I believe the most powerful stories are found in the quiet moments between people—the emotions left unspoken, the relationships shaped by memory, and the choices that define who we become. My filmmaking approach is naturalistic and character-focused, creating emotionally immersive experiences that allow audiences to connect deeply with the characters on screen.',
      currentProject: {
        title: 'SILENCE BETWEEN US',
        role: 'WRITER, DIRECTOR',
        status: 'In Development',
        desc: 'An Australian feature drama exploring migration, family relationships, mental health, masculinity, and generational trauma within the Nepali-Australian community. Currently in development for Australian and international audiences, with a focus on authentic storytelling and emotional truth.',
      },
      featureExperience: {
        title: 'PRAKASH (2022)',
        role: 'ASSOCIATE DIRECTOR / PRODUCTION TEAM',
        desc: 'Contributed throughout development, location scouting, principal photography, production coordination, and post-production support. Worked closely with the director, cast, and production team across remote filming environments, supporting continuity, scheduling, actor coordination, and on-set operations.',
        awards: [
          'National Film Award 2079',
          'Dcine Award 2024',
          'Cine Circle Award 2079',
          'PIM Nepal Film Festival 2022',
          'Spiny Babbler International Film Festival 2023',
          'Nepal Rural Film Festival (NERUFF) 2023',
        ],
      },
      debutWork: {
        title: 'HEART IN A BOX (2015)',
        role: 'DEBUT DOCUMENTARY',
        desc: 'The remarkable journey of A/Prof. Kumud Dhital, pioneering surgeon whose innovations in heart transplantation continue to save countless lives.',
      },
      storytellingThemes: [
        'Family & Generational Relationships',
        'Migration & Belonging',
        'Identity & Cultural Connection',
        'Mental Health & Healing',
        'Masculinity & Vulnerability',
        'Socially Relevant Human Stories',
      ],
      skillsExpertise: [
        'Screenwriting & Story Development',
        'Story Structure & Character Development',
        'Directing Actors',
        'Production Coordination',
        'Visual Storytelling',
        'Feature Film Workflow',
        'Production Development',
      ],
      education: 'Bachelor of Film, Cinema & Interactive Media — Academy of Interactive Technology (AIT), Sydney',
      contact: {
        email: 'info@gyancineart.com',
        portfolio: 'gyancineart.com',
        location: 'Sydney, NSW, Australia',
      },
    },
    {
      id: 'manoj-adhikari',
      name: 'Manoj Adhikari',
      role: 'Executive Producer',
      titleRole: 'Head of Production & Line Producer',
      department: 'Executive Production & Logistics',
      location: 'Kathmandu, Nepal & Sydney, Australia',
      experience: '12+ Years Experience',
      image: '/images/team-manoj.webp',
      alt: 'Manoj Adhikari — Executive Producer at Gyan CineArt',
      labels: [
        'EXECUTIVE PRODUCER',
        'HEAD OF PRODUCTION',
        'CO-PRODUCTIONS',
        'EXPEDITION LOGISTICS',
        'KATHMANDU & SYDNEY',
      ],
      shortBio:
        'Veteran film producer spearheading complex cinematic productions, festival campaigns, and cross-border logistics across Nepal and international film markets.',
      paragraphs: [
        'Veteran film producer and production strategist with over a decade of hands-on experience orchestrating international co-productions, high-budget commercial campaigns, and complex Himalayan location shoots.',
        'Instrumental in managing large-scale multi-departmental film crews, location clearances in extreme environments, co-financing structures, and international theatrical distribution pipelines.',
      ],
      approachTitle: "PRODUCER'S APPROACH",
      approachText:
        'Production is the foundation upon which creative ambition stands. We create an uncompromising operational framework where directors, cinematographers, and actors have the absolute security and technical freedom to push artistic boundaries.',
      currentProject: {
        title: 'BINISH ENTERTAINMENT COLLABORATIONS',
        role: 'EXECUTIVE PRODUCER',
        status: 'Active Production',
        desc: 'Spearheading bilateral film financing and multi-territory production packages bridging South Asian independent cinema with European and Australian co-production funds.',
      },
      featureExperience: {
        title: 'PRAKASH (2022)',
        role: 'PRODUCER',
        desc: 'Orchestrated the complete production pipeline in remote Jumla, managing high-altitude logistics, safety protocols, local community liaisons, and national/international theatrical rollouts.',
        awards: [
          'National Film Award Nominee — Best Feature Producer',
          'Dcine Award 2024 — Critical & Commercial Triumph',
          'International Festival Circuit Distribution',
        ],
      },
      debutWork: {
        title: 'CROSS-BORDER HIMALAYAN COMMERCIALS',
        role: 'LINE PRODUCER & PRODUCTION SUPERVISOR',
        desc: 'Delivering world-class commercial films in extreme high-altitude mountain locations for global brands and tourism boards.',
      },
      storytellingThemes: [
        'Cross-Border Co-Production',
        'Remote Location Expedition Safety',
        'Independent Cinema Financing',
        'Festival Strategy & Distribution',
        'Cultural Continuity & Local Engagement',
      ],
      skillsExpertise: [
        'Executive Film Production',
        'Production Budgeting & Scheduling',
        'Location Scouting & Clearances',
        'International Co-Production Treaty Filming',
        'Theatrical Distribution Logistics',
        'Crew Management & Safety Coordination',
      ],
      education: 'Master of Business Administration & Film Production Strategy — Kathmandu University',
      contact: {
        email: 'info@gyancineart.com',
        portfolio: 'gyancineart.com',
        location: 'Kathmandu, Nepal & Sydney, Australia',
      },
    },
    {
      id: 'bibek-khadka',
      name: 'Bibek Khadka',
      role: 'Director of Photography',
      titleRole: 'Cinematographer & Lighting Designer',
      department: 'Cinematography & Lighting',
      location: 'Kathmandu, Nepal',
      experience: '8+ Years Experience',
      image: '/images/team-bibek.webp',
      alt: 'Bibek Khadka — Cinematographer & Lighting Designer',
      labels: [
        'DIRECTOR OF PHOTOGRAPHY',
        'LIGHTING DESIGNER',
        'ANAMORPHIC SPECIALIST',
        'STEADICAM & GIMBAL',
        'NEPAL & INTERNATIONAL',
      ],
      shortBio:
        'Master of lighting design and cinematic texture, specializing in naturalistic illumination, high-contrast chiaroscuro, and kinetic camera movement.',
      paragraphs: [
        'Accomplished cinematographer celebrated for his painterly approach to light and shadow across South Asian cinema, commercial narratives, and music films.',
        'With an instinctive eye for organic lighting and vintage glass character, Bibek crafts imagery that feels visually arresting yet grounded in narrative honesty.',
      ],
      approachTitle: "CINEMATOGRAPHY APPROACH",
      approachText:
        'Light is emotional vocabulary. The best cinematography never calls attention to itself—it feels like nature itself illuminated the scene to reveal the character’s internal truth.',
      currentProject: {
        title: 'ETHEREAL HORIZONS BRAND FILM',
        role: 'DIRECTOR OF PHOTOGRAPHY',
        status: 'Post-Production',
        desc: 'A visually lush commercial narrative exploring mountain horizons, high-contrast chiaroscuro lighting, and fluid camera choreography.',
      },
      featureExperience: {
        title: 'WHISPERS OF THE WIND (2023)',
        role: 'DIRECTOR OF PHOTOGRAPHY',
        desc: 'Lensed an atmospheric narrative short in extreme weather conditions using anamorphic primes and minimal organic practical illumination.',
        awards: [
          'Best Cinematography — National Independent Shorts',
          'Excellence in Lighting Award — Commercial Media Guild',
        ],
      },
      debutWork: {
        title: 'KATHMANDU DUSK (2020)',
        role: 'DIRECTOR OF PHOTOGRAPHY',
        desc: 'A groundbreaking visual music film captured entirely during the 30-minute dusk window in the historic streets of Patan.',
      },
      storytellingThemes: [
        'Naturalistic Light & Chiaroscuro',
        'Kinetic Camera Movement & Steadicam',
        'Atmospheric & Neorealist Aesthetics',
        'Vintage & Anamorphic Optical Character',
      ],
      skillsExpertise: [
        'Feature & Commercial Cinematography',
        'Advanced Lighting Design & Gaffing',
        'Anamorphic & Large-Format Sensor Exposure',
        'Gimbal & Steadicam Camera Operation',
        'Color-Accurate Exposure & Sensor Calibration',
      ],
      education: 'Diploma in Film Cinematography & Optical Science — Kathmandu Film Academy',
      contact: {
        email: 'info@gyancineart.com',
        portfolio: 'gyancineart.com',
        location: 'Kathmandu, Nepal',
      },
    },
    {
      id: 'surya-shahi',
      name: 'Surya Shahi',
      role: 'Film Director & Screenwriter',
      titleRole: 'Auteur Narrative Director',
      department: 'Direction & Screenwriting',
      location: 'Jumla & Kathmandu, Nepal',
      experience: '9+ Years Experience',
      image: '/images/team-surya.webp',
      alt: 'Surya Shahi — Film Director & Visual Storyteller',
      labels: [
        'FILM DIRECTOR',
        'SCREENWRITER',
        'AUTEUR CINEMA',
        'VENICE & LOCARNO ALUM',
        'KARNALI & KATHMANDU',
      ],
      shortBio:
        'Acclaimed director recognized on the international festival circuit for raw, poetic cinema exploring remote Himalayan cultures and heartfelt human resilience.',
      paragraphs: [
        'Internationally acclaimed film director whose poetic cinematic voice is deeply rooted in the rugged landscapes and indigenous stories of Karnali.',
        'His films have traveled to premier world film festivals, drawing international praise for their non-professional casting intimacy, profound human dignity, and meditative pacing.',
      ],
      approachTitle: "DIRECTOR'S APPROACH",
      approachText:
        'Silence is often the most resonant sound in cinema. When you trust the landscape and the face of a human being, the emotional truth requires no artificial embellishment.',
      currentProject: {
        title: 'CHILDREN OF THE SNOW',
        role: 'DIRECTOR & SCREENWRITER',
        status: 'In Development',
        desc: 'A festival-tier feature exploring childhood, geography, and cultural memory in the high Himalayan plateaus, backed by international co-production funds.',
      },
      featureExperience: {
        title: 'SONGS OF THE HIGH PASS (2022)',
        role: 'DIRECTOR & SCREENWRITER',
        desc: 'A celebrated short film screened globally, depicting remote Himalayan community life with poetic neorealism.',
        awards: [
          'Official Selection & Special Jury Award — Venice Film Festival (Critics’ Week)',
          'Locarno Open Doors Residency & Grant Winner',
          'Busan International Film Festival Asian Cinema Fund',
        ],
      },
      debutWork: {
        title: 'ECHOES FROM JUMLA (2018)',
        role: 'DIRECTOR',
        desc: 'An intimate docufilm documenting ancient seasonal migration routes across Karnali.',
      },
      storytellingThemes: [
        'Indigenous Culture & Mountain Communities',
        'Childhood, Memory & Human Dignity',
        'Slow Cinema & Neorealist Aesthetics',
        'Non-Actor Casting & Emotional Truth',
      ],
      skillsExpertise: [
        'Auteur Narrative Directing',
        'Screenwriting & World-Building',
        'Community & Non-Actor Directing',
        'Visual Pacing & Meditative Storytelling',
        'Festival Strategy & Auteur Masterclasses',
      ],
      education: 'Master of Fine Arts (Directing & Film Theory) — South Asian Film Collective',
      contact: {
        email: 'info@gyancineart.com',
        portfolio: 'gyancineart.com',
        location: 'Jumla & Kathmandu, Nepal',
      },
    },
    {
      id: 'sushant-shrestha',
      name: 'Sushant Shrestha',
      role: 'Senior Colorist',
      titleRole: 'Post-Production Supervisor & DI Colorist',
      department: 'Post-Production & Look Design',
      location: 'Sydney, Australia & Remote',
      experience: '8+ Years Experience',
      image: '/images/team-sushant.webp',
      alt: 'Sushant Shrestha — Senior Colorist & Post-Production Supervisor',
      labels: [
        'SENIOR COLORIST',
        'POST-PRODUCTION SUPERVISOR',
        'DAVINCI RESOLVE',
        'THEATRICAL & HDR FINISHING',
        'SYDNEY & REMOTE',
      ],
      shortBio:
        'Certified DaVinci Resolve colorist crafting tailored look-up tables (LUTs), print film emulation, and Dolby Vision theatrical masters.',
      paragraphs: [
        'Specialist in visual finishing and look development, bridging technical color science with narrative mood for feature films, high-end commercials, and streaming releases.',
        'Operates a calibrated DCI-P3 theatrical and Rec.709/Dolby Vision HDR grading suite in Sydney, ensuring cinematic color fidelity from set to cinema screen.',
      ],
      approachTitle: "COLORIST'S APPROACH",
      approachText:
        'Color grading is the final emotional rewrite of the cinematography. It subtly directs the viewer’s subconscious gaze and cements the film’s atmospheric soul.',
      currentProject: {
        title: 'SYDNEY FASHION WEEK GLOBAL CAMPAIGN',
        role: 'LEAD FINISHING COLORIST',
        status: 'Completed',
        desc: 'High-fashion international commercial grade featuring rich skin tones, custom film grain, and high-dynamic-range color separation.',
      },
      featureExperience: {
        title: 'PRAKASH (2022)',
        role: 'DIGITAL INTERMEDIATE COLORIST',
        desc: 'Crafted the distinct raw, cool Himalayan daylight palette and intimate warm tungsten interior look for the theatrical release.',
        awards: [
          'Official Selection — Australian Colorists Guild Showcase',
          'Certified Blackmagic Design DaVinci Resolve Master Trainer',
        ],
      },
      debutWork: {
        title: 'HEART IN A BOX (2015)',
        role: 'LEAD COLORIST (HDR MASTER)',
        desc: 'Calibrated clinical documentary lighting into an emotionally deep, cinematic medical narrative.',
      },
      storytellingThemes: [
        'Print Film Emulation & Organic Texture',
        'ACES Color Managed Production Workflows',
        'Theatrical DCI-P3 & Dolby Vision HDR Standards',
        'Nuanced Skin Tone & Atmosphere Calibration',
      ],
      skillsExpertise: [
        'DaVinci Resolve Studio Mastery',
        'Kodak 2383 / Fuji 3513 Film Emulation',
        'Dolby Vision & HDR10+ Theatrical Mastering',
        'Color Management & Technical Calibration',
        'Film Grain & Halation Texture Modeling',
      ],
      education: 'Bachelor of Digital Media & Color Science — University of Technology Sydney (UTS)',
      contact: {
        email: 'info@gyancineart.com',
        portfolio: 'gyancineart.com',
        location: 'Sydney, Australia & Remote',
      },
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
