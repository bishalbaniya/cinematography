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
      id: 'screenwriting-dramaturgy',
      number: '01',
      title: 'Screenwriting & Story Dramaturgy',
      category: 'Development & Story',
      tagline: 'Original concepts, treatments, character arcs, and script doctoring',
      description:
        'Crafting emotionally resonant, character-driven narratives from initial concept through treatment, beat outline, and final shooting screenplay. Grounded in authentic subtext, dramatic progression, and cross-cultural themes including migration, family, identity, and intergenerational relationships.',
      highlights: [
        'Original story development from concept through treatment and draft revisions',
        'Character arcs, dramatic conflict, subtext, and emotional progression',
        'Script doctoring, screenplay analysis, and dramaturgy consultation',
        'Cross-cultural storytelling bridging Australian, South Asian, and global diaspora perspectives',
      ],
      tools: ['Celtx', 'Final Draft', 'Story Treatments', 'Beat Outlines'],
      deliveryScope: 'Narrative Feature Screenplays & Treatments',
    },
    {
      id: 'directing-performance',
      number: '02',
      title: 'Film Directing & Actor Performance',
      category: 'Directing & Performance',
      tagline: 'Naturalistic actor direction, performance coaching, and scene construction',
      description:
        'Directorial practice centred on character motivation, emotional objectives, and unspoken subtext rather than dialogue alone. Developing collaborative rehearsal spaces where actors make truthful, emotionally connected choices, paired with disciplined scene blocking and camera perspective.',
      highlights: [
        'Character motivation and emotional objectives-led directing',
        'In-depth rehearsal collaboration to discover character relationships and scene dynamics',
        'Scene blocking, camera perspective, and visual rhythm as dramatic structure',
        'Translating dramatic intention into practical set decisions across complex environments',
      ],
      tools: ['Actor Rehearsals', 'Scene Blocking', 'Directorial Treatments', 'Subtext Coaching'],
      deliveryScope: 'Feature Narratives & Episodic Drama',
    },
    {
      id: 'cinematography-visuals',
      number: '03',
      title: 'Cinematography & Camera Systems',
      category: 'Cinematography & Lighting',
      tagline: 'ARRI / RED authorized workflows, naturalistic lighting, and remote terrain visuals',
      description:
        'World-class cinematography with certified RED Authorized workflows (Multimatte partnership) and ARRI camera systems. Specializing in naturalistic lighting design, intimate framing, visual restraint, and extreme remote-environment cinematography ranging from remote Himalayan peaks to Sydney urban landscapes.',
      highlights: [
        'First and only RED Authorized rental house workflow integration in Nepal (Multimatte)',
        'Naturalistic lighting design, compositional restraint, and atmospheric mood creation',
        'High-altitude and remote mountain cinematography (Jumla, Karnali Region, Nepal)',
        'Documentary realism and emotionally immersive visual language across Australia and South Asia',
      ],
      tools: ['RED V-Raptor / Komodo', 'ARRI Alexa Mini LF', 'Anamorphic Glass', 'Master Primes'],
      deliveryScope: 'Cinema 4K/8K Theatrical Master Packages',
    },
    {
      id: 'virtual-production',
      number: '04',
      title: 'Virtual Production & Unreal Engine',
      category: 'Advanced Tech & VFX',
      tagline: 'Real-time in-camera VFX (ICVFX), LED volumes, and real-time CG environments',
      description:
        'Pioneering virtual production direction integrating Epic Games Unreal Engine to bridge live-action cinematography with photorealistic real-time digital environments. Offering innovative pre-visualization, in-camera visual effects (ICVFX), and virtual set design for feature films, commercials, and digital content.',
      highlights: [
        'Unreal Engine 5 virtual production integration and real-time set simulation',
        'In-camera visual effects (ICVFX) on LED volume stages (QE Studio & Multimatte)',
        'Real-time pre-visualization (pre-vis), virtual camera scouting, and tech-vis',
        'Cost-effective multi-location shooting within controlled, high-fidelity studio environments',
      ],
      tools: ['Unreal Engine 5', 'In-Camera VFX (ICVFX)', 'LED Volume Stages', 'Real-Time Tracking'],
      deliveryScope: 'Real-Time Studio Virtual Production & Pre-vis',
    },
    {
      id: 'feature-production',
      number: '05',
      title: 'Feature & Documentary Production',
      category: 'Production Management',
      tagline: 'Pre-production logistics, remote location scouting, and end-to-end set leadership',
      description:
        'Comprehensive feature film and documentary production management across Australia and Nepal. From remote location scouting and budgeting to on-set operational leadership, tight schedule management, multi-disciplinary crew coordination, and sensitive documentary access.',
      highlights: [
        'Remote and cross-border location scouting across Australia and remote Nepal',
        'Complete production coordination, shooting schedules, and budget optimization',
        'On-set leadership managing actors, technical crews, and multi-department teams',
        'Medical, humanitarian, and investigative documentary filmmaking expertise',
      ],
      tools: ['Movie Magic Scheduling', 'Cross-Border Fixers', 'High-Altitude Logistics', 'Permit Management'],
      deliveryScope: 'Full Scale Pre-Production & On-Set Operations',
    },
    {
      id: 'commercials-branded',
      number: '06',
      title: 'Commercials & Branded Content',
      category: 'Commercial & Agency',
      tagline: 'Brand campaigns, digital storytelling, commercials, and corporate documentaries',
      description:
        'High-profile commercial campaigns and branded visual narratives developed for advertising studios, global brands, and enterprise clients. Combining cinematic visual fidelity with strategic brand messaging to deliver high audience engagement from concept through post-production delivery.',
      highlights: [
        'Commercial campaign concept development, storyboarding, and director treatments',
        'End-to-end agency and client collaboration aligning creative with business goals',
        'Branded films, executive podcasts, corporate documentaries, and social campaigns',
        'High-turnaround broadcast and multi-platform digital delivery standards',
      ],
      tools: ['Adobe Creative Cloud', 'Commercial Multicam Suites', 'Studio Lighting Rigs', 'Color Workflows'],
      deliveryScope: 'Agency Campaigns & Digital Brand Narratives',
    },
    {
      id: 'post-production-color',
      number: '07',
      title: 'Post-Production, Color Grading & Sound',
      category: 'Post-Production & Finish',
      tagline: 'Editorial montage, DaVinci Resolve color grading, VFX compositing, and audio',
      description:
        'Meticulous post-production services designed to protect narrative intention, rhythm, and character continuity. Complete editorial assembly, DaVinci Resolve cinematic color grading, VFX compositing, sound design, and master delivery adhering to global theatrical and streaming standards.',
      highlights: [
        'Precision narrative editorial montage in Adobe Premiere Pro and DaVinci Resolve',
        'Advanced cinematic color grading, tone sculpting, and look development',
        'Sound design, dialogue cleanup, foley editing, and acoustic immersion',
        'Visual effects compositing, cleanup, and multi-format master exports (DCP, ProRes, Web)',
      ],
      tools: ['DaVinci Resolve Studio', 'Adobe Premiere Pro', 'After Effects', 'Dolby Master Delivery'],
      deliveryScope: 'Theatrical DCP, HDR & Dolby Master Exports',
    },
    {
      id: 'co-production-festivals',
      number: '08',
      title: 'International Co-Production & Festivals',
      category: 'Co-Production & Distribution',
      tagline: 'Australia-Nepal co-production packaging, financing, and festival pathways',
      description:
        'Strategic packaging, financing pathways, and international co-production facilitation connecting Australia, Nepal, and international markets. Backed by industry leadership (Australian Directors Guild, Resonating Pictures, Asian Producers Network, Berlinale Talents) to steer films onto premier global festival and theatrical pathways.',
      highlights: [
        'International co-production agreements and packaging between Australia and South Asia',
        'Film packaging, financing strategy, and festival market engagement',
        'Targeted festival submission pathways (Cannes, Berlinale, Busan, Tokyo Docs, DMZ Docs)',
        'Official theatrical trailer production, press kit packaging, and distribution liaison',
      ],
      tools: ['Co-Production Guidance', 'Festival Strategy Roadmaps', 'EPK & Press Kits', 'Trailer Editing'],
      deliveryScope: 'Global Festival Roadmaps & Cross-Border Packaging',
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
      title: 'Prakash (2022)',
      role: 'Associate Director & Production Coordination',
      category: 'Feature Film · Social Drama',
      tag: 'Feature Film',
      director: 'Dinesh Raut',
      producer: 'Mahendra Adhikari / Binish Entertainment',
      location: 'Jumla, Karnali Region, Nepal',
      year: '2022',
      runtime: '135 Mins',
      cameraOptics: 'ARRI Alexa Mini LF · Ultra Primes',
      description:
        'A critically acclaimed social drama following a young man from a remote Himalayan village who dreams of becoming a schoolteacher, battling systemic barriers, institutional corruption, and caste prejudice in Nepal’s rugged Karnali region.',
      impact:
        'Winner of 4 National Film Awards (including Best Actor & Best Cinematography), Dcine Award 2024, and official selection across international film festivals. Celebrated for raw neorealist cinematography in harsh high-altitude terrain.',
      highlights: [
        'High-altitude Himalayan location filming in remote Jumla',
        'Naturalistic subtext-driven actor rehearsal process',
        'Complex on-set logistics managing local village communities and mountain weather extremes',
        'Theatrical 4K master color finishing and international theatrical distribution',
      ],
      tools: ['ARRI Alexa Mini LF', 'Ultra Primes', 'High-Altitude Rigging', 'DCI 4K DCP'],
      btsGallery: [
        {
          src: '/images/bts-jumla.jpg',
          caption: 'High-Altitude ARRI Rigging & Village Scene Rehearsal in Jumla',
          sub: 'Directorial blocking in sub-zero Himalayan mountain weather with ARRI Alexa Mini LF'
        },
        {
          src: '/images/prakash-real.webp',
          caption: 'On-Location Directorial Unit & Mountain Community Logistics',
          sub: 'Authentic village casting and local community collaboration in Karnali'
        }
      ],
      image: '/images/prakash-real.webp',
      imagePosition: 'top center',
      alt: 'Prakash (2022) — Associate Director Gyan Thapa on location in Jumla',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'heart-in-a-box',
      number: '02',
      title: 'Heart in a Box',
      role: 'Director, Filmmaker & Cinematographer',
      category: 'Documentary · Medical Science',
      tag: 'Documentary',
      director: 'Gyan Thapa',
      producer: 'Gyan CineArt & Independent Media',
      location: 'St Vincent’s Hospital, Sydney, Australia',
      year: '2015',
      runtime: '48 Mins',
      cameraOptics: 'Cinema Verité Rig · Low-Light Master Primes',
      description:
        'Chronicles the groundbreaking journey of A/Prof. Kumud Dhital, pioneering Cardiothoracic and Transplant Surgeon at St Vincent’s Hospital Sydney, known worldwide for revolutionary heart transplantations from DCD (donation after circulatory death) donors.',
      impact:
        'An emotionally gripping medical documentary celebrated for bridging groundbreaking surgical science with profound human triumphs, donor family empathy, and ethical questions.',
      highlights: [
        'Sensitive observational cinema verité inside sterile cardiac operating theatres',
        'Human-first storytelling connecting groundbreaking cardiac science with donor families',
        'Naturalistic low-light cinematography under complex hospital lighting conditions',
        'In-depth interviews with pioneering transplant surgeon A/Prof. Kumud Dhital',
      ],
      tools: ['Cinema Verité Camera Rig', 'Prime Glass', 'Live Operating Suite Audio', 'DaVinci Resolve'],
      btsGallery: [
        {
          src: '/images/bts-heart-box.jpg',
          caption: 'Cinema Verité Inside St Vincent’s Cardiac Surgical Theatre',
          sub: 'Filming A/Prof. Kumud Dhital during revolutionary DCD heart perfusion'
        },
        {
          src: '/images/heart-in-a-box-real.webp',
          caption: 'Sterile Operating Environment & Observational Cinematography',
          sub: 'Unobtrusive handheld camera discipline in high-stakes cardiac procedures'
        }
      ],
      image: '/images/heart-in-a-box-real.webp',
      alt: 'Documentary Heart in a Box — St Vincent’s Hospital Sydney',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'multimatte',
      number: '03',
      title: 'Multimatte Virtual Studio & ICVFX',
      role: 'Virtual Production Director',
      category: 'Virtual Production · Unreal Engine 5',
      tag: 'Virtual Production',
      director: 'Gyan Thapa',
      producer: 'Multimatte & QE Studio',
      location: 'Sydney, Australia & Multimatte Stage',
      year: '2023–Present',
      runtime: 'Studio Directorate',
      cameraOptics: 'RED V-Raptor · OptiTrack Real-Time Tracking',
      description:
        'Pioneering virtual production pipelines integrating Epic Games Unreal Engine 5 with live-action cinema lighting and optics. Directing real-time in-camera visual effects (ICVFX) on LED volume stages for commercial campaigns and narrative projects.',
      impact:
        'Integrated Nepal’s first RED Authorized rental house workflow with cutting-edge LED volume virtual stages, drastically compressing production cycles while elevating visual fidelity.',
      highlights: [
        'Photorealistic 3D environment simulation in Unreal Engine 5',
        'In-Camera Visual Effects (ICVFX) with zero green-screen spill',
        'Real-time OptiTrack camera tracking with matched optical parallax',
        'Multi-location cinematic setups within a single controlled soundstage',
      ],
      tools: ['Unreal Engine 5', 'RED V-Raptor', 'LED Volume Stages', 'OptiTrack', 'DMX Lighting'],
      btsGallery: [
        {
          src: '/images/bts-virtual-stage.jpg',
          caption: 'Real-Time ICVFX on Curved LED Volume with RED Tracking',
          sub: 'Unreal Engine 5 photorealistic parallax and synchronized studio lighting'
        },
        {
          src: '/images/multimatte-real.webp',
          caption: 'OptiTrack Optical Sensor Alignment & Director Workstation',
          sub: 'Zero-latency camera tracking and real-time in-camera composite monitoring'
        }
      ],
      image: '/images/multimatte-real.webp',
      alt: 'Creative Direction at Multimatte — Virtual Production Studio',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'silence-between-us',
      number: '04',
      title: 'Silence Between Us',
      role: 'Writer & Director',
      category: 'Feature Film · Diaspora Drama',
      tag: 'Feature Film',
      director: 'Gyan Thapa',
      producer: 'Gyan CineArt / Australian Packaging',
      location: 'Sydney (Australia) & Kathmandu (Nepal)',
      year: 'In Development',
      runtime: '110 Mins (Projected)',
      cameraOptics: 'Large Format Cinema Optics · Anamorphic Package',
      description:
        'An emotionally resonant Australian feature drama exploring migration, family relationships, mental health, masculinity, and generational trauma within the contemporary Nepali-Australian diaspora community.',
      impact:
        'Endorsed by Australian Directors Guild (ADG) development frameworks, designed for premier international film festival circuits and theatrical release across Australia and South Asia.',
      highlights: [
        'Original screenplay grounded in deep cultural and emotional subtext',
        'Cross-border filming infrastructure connecting Sydney urban settings with Nepal heritage',
        'Naturalistic rehearsal framework focusing on unspoken emotional distance',
        'Targeted international festival and theatrical release pathways',
      ],
      tools: ['Final Draft', 'Directorial Rehearsal Methods', 'Anamorphic Cinema Glass', '4K Master'],
      btsGallery: [
        {
          src: '/images/bts-commercial.jpg',
          caption: 'Directorial Actor Coaching & Rehearsal Framework in Sydney Studio',
          sub: 'Developing emotional subtext and dramatic progression prior to principal photography'
        },
        {
          src: '/images/hero.jpeg',
          caption: 'Cinematic Mood Board & Visual Atmosphere Development',
          sub: 'Exploring the visual language of diaspora isolation and cultural belonging'
        }
      ],
      image: '/images/hero.jpeg',
      alt: 'Silence Between Us — Feature Film in Development',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'commercial-campaigns',
      number: '05',
      title: 'Commercial & Branded Media Campaigns',
      role: 'Commercial Director & Cinematographer',
      category: 'Commercials · Brand Anthems',
      tag: 'Commercials',
      director: 'Gyan Thapa',
      producer: 'Sydney Advertising Studios & QE Studio',
      location: 'Sydney, NSW, Australia',
      year: '2021–Present',
      runtime: 'Multi-Format Deliverables',
      cameraOptics: 'RED Komodo & ARRI Alexa Mini · Studio Multicam',
      description:
        'Directing and cinematography for high-impact commercial campaigns, executive profiles, corporate documentaries, and brand narratives developed for leading advertising agencies and enterprise clients.',
      impact:
        'Delivering high audience engagement through cinematic visual scale, tight narrative structure, and high-turnaround multi-platform broadcast deliveries.',
      highlights: [
        'Director treatments, storyboard ideation, and agency pitch decks',
        'Multicam studio lighting rigs and narrative-driven commercial montage',
        'DaVinci Resolve custom look development for luxury and tech brands',
        'Multi-aspect ratio deliverables (16:9, 9:16, 1:1, 4:5) for global distribution',
      ],
      tools: ['RED Komodo', 'ARRI Alexa Mini', 'DaVinci Resolve Studio', 'Studio Lighting Rigs'],
      btsGallery: [
        {
          src: '/images/bts-commercial.jpg',
          caption: 'High-End Studio Multicam Setup & Wireless Video Village',
          sub: 'Precision lighting grid and real-time client monitor village'
        },
        {
          src: '/images/hero-1.webp',
          caption: 'Brand Narrative Framing & Optical Look Development',
          sub: 'Custom LUT pipeline calibrated for broadcast and streaming deliveries'
        }
      ],
      image: '/images/hero-1.webp',
      alt: 'Commercial & Branded Visual Media — Sydney Advertising Studios',
      link: '/portfolio',
      featured: true,
    },
    {
      id: 'himalayan-expeditions',
      number: '06',
      title: 'High-Altitude Himalayan Cinema Logistics',
      role: 'Cinematographer & Field Coordinator',
      category: 'Documentary · Remote Expeditions',
      tag: 'Documentary',
      director: 'Field Expedition Team',
      producer: 'Gyan CineArt & Multimatte Logistics',
      location: 'Karnali Region & Jumla, Nepal',
      year: '2022–2024',
      runtime: 'Expedition Capture',
      cameraOptics: 'Ruggedized RED Rigging · Extreme Weather Optics',
      description:
        'Specialized high-altitude remote filmmaking capturing rugged Himalayan environments under sub-zero temperatures, thin atmospheric oxygen, and challenging off-grid mountain terrain.',
      impact:
        'Demonstrated operational mastery in extreme environments, combining rugged logistical resilience with uncompromising cinema aesthetics.',
      highlights: [
        'Off-grid power generation and battery conditioning in sub-zero climates',
        'High-altitude packable cinema rigs with custom optical weatherproofing',
        'Location permits, mountain community liaison, and local Sherpa coordination',
        'Raw natural lighting capture across high Himalayan mountain passes',
      ],
      tools: ['Ruggedized RED Packages', 'Solar Generator Stations', 'Local Fixer Network', 'Drone 4K HDR'],
      btsGallery: [
        {
          src: '/images/bts-jumla.jpg',
          caption: 'Field Expedition Camera Unit on Steep Mountain Terrain',
          sub: 'Off-grid battery conditioning and ruggedized cinema rigging at high altitudes'
        },
        {
          src: '/images/project-01.webp',
          caption: 'Remote Himalayan Location Logistics & Cultural Engagement',
          sub: 'Working directly with mountain communities and local fixers'
        }
      ],
      image: '/images/project-01.webp',
      alt: 'High-Altitude Himalayan Cinema Expedition — Karnali Region, Nepal',
      link: '/portfolio',
      featured: true,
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
        email: 'gyan.cineart@gmail.com',
        portfolio: 'www.gyanthapa.com',
        location: 'Sydney, NSW, Australia',
      },
    },
    {
      id: 'manoj-adhikari',
      name: 'Manoj Adhikari',
      role: 'Executive Producer • Producer • Director',
      titleRole: 'Executive Producer • Producer • Director',
      department: 'Executive Production & Direction',
      location: 'Sydney, Australia',
      experience: '15+ Years Experience',
      image: '/images/team-manoj.webp',
      alt: 'Manoj Adhikari — Executive Producer, Producer and Director',
      labels: [
        'EXECUTIVE PRODUCER',
        'PRODUCER',
        'DIRECTOR',
        'AUSTRALIAN DIRECTORS GUILD',
        'SYDNEY & NEPAL',
      ],
      shortBio:
        'Australian-Nepali filmmaker, producer, and director with more than 15 years of experience across feature films, independent productions, distribution, and international co-productions.',
      paragraphs: [
        'Manoj Adhikari is an Australian-Nepali filmmaker, producer, and director with more than 15 years of experience across feature films, independent productions, film distribution, and event management. He has worked in key leadership roles spanning directing, executive producing, line producing, and production management across Nepal and Australia.',
        'As a long-standing member of both the Film Directors’ Guild of Nepal and the Australian Directors’ Guild, Manoj brings extensive industry knowledge, international collaboration experience, and a strong understanding of independent film financing and production.',
      ],
      approachTitle: "PRODUCER'S APPROACH",
      approachText:
        'Combining creative leadership with practical production expertise to build sustainable pathways for international co-productions, strategic partnerships, funding access, and global festival distribution.',
      currentProject: {
        title: 'SILENCE BETWEEN US',
        role: 'EXECUTIVE PRODUCER',
        status: 'In Development',
        desc: 'Supporting the development, packaging, financing strategy, and international collaboration of Silence Between Us, helping position the project for Australian and international funding opportunities, festival pathways, and market engagement.',
      },
      featureExperience: {
        title: "SELECTED PRODUCER'S CREDITS",
        role: 'DIRECTOR / PRODUCER / LINE PRODUCER',
        desc: 'Purpala (Ongoing — Director), Sunkeshari (2017 — Executive Producer), Dokha (2022 — Producer), Happy New Year (2016 — Line Producer), The Winner (2014–2016 — Line Producer), Ritu (2011–2014 — Director).',
        awards: [
          "Member — Film Directors' Guild of Nepal",
          "Member — Australian Directors' Guild",
          'Judge — Nepali Cinema Script Writing Competition',
          'Film Distributor & Event Organiser',
        ],
      },
      debutWork: {
        title: 'RITU (2011–2014)',
        role: 'DIRECTOR',
        desc: 'Groundbreaking romantic feature film produced and directed across Australian locations, bridging Diaspora cinema with South Asian audiences.',
      },
      storytellingThemes: [
        'Australian & International Co-Production',
        'Strategic Partnerships & Funding Access',
        'Festival Pathways & Global Distribution',
        'Cross-Cultural Diaspora Narratives',
      ],
      skillsExpertise: [
        'Executive Producing',
        'Feature Film Production',
        'Production Management',
        'Film Development',
        'Team Leadership',
        'International Co-Productions',
        'Distribution & Marketing',
        'Festival Strategy',
      ],
      education: "Member of Australian Directors' Guild & Film Directors' Guild of Nepal",
      contact: {
        phone: '0404 200 708',
        email: 'linkingmanoj@gmail.com',
        location: 'Sydney, Australia',
      },
    },
    {
      id: 'bibek-khadka',
      name: 'Bibek Khadka',
      role: 'Director of Photography (DOP)',
      titleRole: 'Director of Photography (DOP)',
      department: 'Cinematography & Visual Direction',
      location: 'Kathmandu, Nepal',
      experience: '10+ Years Experience',
      image: '/images/team-bibek.webp',
      alt: 'Bibek Khadka — Director of Photography (DOP)',
      labels: [
        'DIRECTOR OF PHOTOGRAPHY',
        'CINEMATOGRAPHER',
        'NATURALISTIC LIGHTING',
        'DOCUMENTARY REALISM',
        'KATHMANDU & GLOBAL',
      ],
      shortBio:
        'Kathmandu-based cinematographer known for his naturalistic visual style and emotionally driven imagery across acclaimed feature films, documentaries, and international productions.',
      paragraphs: [
        'Bibek Khadka is a Kathmandu-based cinematographer with experience across feature films, documentaries, commercials, and international productions. Known for his naturalistic visual style and emotionally driven imagery, he brings a strong understanding of visual storytelling, composition, and cinematic mood.',
        'His work includes the acclaimed Nepali feature Julebi (2023) as Director of Photography, the award-winning documentary The Last Shepherd, and multiple narrative and documentary productions across Nepal and international collaborations that explore authentic human stories through visually immersive cinematography.',
      ],
      approachTitle: 'VISUAL APPROACH',
      approachText:
        '“Great cinematography doesn’t just show a story — it lets audiences feel it.” Rooted in naturalistic cinematography, character-driven storytelling, documentary realism, and emotional visual language.',
      currentProject: {
        title: 'SILENCE BETWEEN US',
        role: 'DIRECTOR OF PHOTOGRAPHY',
        status: 'In Development',
        desc: 'Responsible for developing and executing the film’s visual language across all stages of production, creating a cinematic style that supports the story’s themes of family, migration, identity, memory, and healing.',
      },
      featureExperience: {
        title: 'SELECTED CINEMATOGRAPHY CREDITS',
        role: 'DIRECTOR OF PHOTOGRAPHY (DOP)',
        desc: 'Sinner (2026 — DOP, Nepal IFF Selection), Julebi (2023 — Feature Film DOP), Lori: Melancholy of My Mother’s Lullabies (2022 — Camera Operator, Festival de Cannes Special Mention), Crime Patrol: Modus Operandi (2022 — TV Series DOP), Kalli (2016 — DOP). Ongoing: Family Matter (Dir. Surya Shahi), The Last Shepherd, Tamul, Kinara.',
        awards: [
          'Festival De Cannes 2022 — Winner "Special Mention Award" (Lori)',
          'Tokyo Docs 2024 — Winner Al Jazeera Co-Production Award',
          'DMZ Docs 2025 — Winner DMZ Docs Excellence Award',
          'Kolkata International Film Festival 2023 — Official Selection',
          'Nepal International Film Festival 2024 & 2026 — Official Selection',
        ],
      },
      debutWork: {
        title: 'KALLI (2016)',
        role: 'DIRECTOR OF PHOTOGRAPHY',
        desc: 'Narrative Short — Official Selection at Ekadeshma International Short Film Festival 2016.',
      },
      storytellingThemes: [
        'Naturalistic Cinematography',
        'Character-Driven Visual Storytelling',
        'Documentary Realism',
        'Emotional Visual Language',
        'Location-Based Himalayan Filmmaking',
      ],
      skillsExpertise: [
        'Feature Film & Documentary Workflow',
        'Naturalistic Cinematography',
        'Character-Driven Storytelling',
        'Location-Based Filmmaking',
        'Colour & Mood Creation',
        'Collaboration & Teamwork',
      ],
      education: 'Professional Cinematography & Camera Systems Certification — Kathmandu, Nepal',
      contact: {
        email: 'bibek.cinematographer@gmail.com',
        portfolio: 'www.bibekkhadka.com',
        location: 'Kathmandu, Nepal',
      },
    },
    {
      id: 'surya-shahi',
      name: 'Surya Shahi',
      role: 'Screenwriter • Director • Actor • Producer',
      titleRole: 'Screenwriter • Director • Actor • Producer',
      department: 'Direction & Screenwriting',
      location: 'New York, USA',
      experience: '8+ Years Experience',
      image: '/images/team-surya.webp',
      alt: 'Surya Shahi — Screenwriter, Director, Actor and Producer',
      labels: [
        'SCREENWRITER',
        'DIRECTOR',
        'ACTOR',
        'BERLINALE ALUM',
        'NEW YORK & NEPAL',
      ],
      shortBio:
        'New York-based screenwriter, director, and actor with an MFA in Film Directing from Stony Brook University; Berlinale Generation KPlus premiering auteur filmmaker.',
      paragraphs: [
        'Surya Shahi is a screenwriter, director, and actor based in New York, USA. He holds an MFA in Film Directing (2025) from Stony Brook University and a BFA in Acting with a BA in International Studies from Elon University (2018).',
        'He has worked across a range of creative and production roles, including assistant director, casting director, acting coach, and producer. His directorial debut, Wheels on the Bus, premiered at the Berlin International Film Festival in 2022 and received multiple national and international awards.',
        'He has taught undergraduate film courses at Stony Brook University and acting at the International College of Film Studies, Oscar, Kathmandu, Nepal. Surya is currently in post-production on his debut feature film, Family Matter.',
      ],
      approachTitle: "DIRECTOR & WRITER'S VISION",
      approachText:
        '“Stories have the power to connect, heal, and transform the way we see the world.” Bringing strong storytelling instincts, visual sensitivity, and a deep understanding of character-driven narratives.',
      currentProject: {
        title: 'SILENCE BETWEEN US',
        role: 'WRITER',
        status: 'In Development',
        desc: 'Writing and story development for Silence Between Us, crafting authentic character-driven narratives, emotional resonance, and cross-cultural perspective with strong discipline.',
      },
      featureExperience: {
        title: "SELECTED WRITER'S CREDITS",
        role: 'WRITER & DIRECTOR',
        desc: '2023: Beneath The Moonlight — Student project for Master Degree in the US; 2022: Wheels On The Bus — Berlin International Film Festival; 2017: A Curious Girl — Best Film Generation KPlus, Berlin International Film Festival. Debut feature Family Matter currently in post-production.',
        awards: [
          '72nd Internationale Filmfestspiele Berlin — Generation KPlus 2022',
          'National Film Award — Best Short Film 2022',
          'Kathmandu International Mountain Film Festival (KIMFF) — Best Fiction 2022',
        ],
      },
      debutWork: {
        title: 'A CURIOUS GIRL (2017)',
        role: 'WRITER & DIRECTOR',
        desc: 'Won Best Film Generation KPlus at the Berlin International Film Festival, garnering international critical acclaim.',
      },
      storytellingThemes: [
        'Character-Driven Narratives',
        'Cross-Cultural Exploration',
        'Emotional Resonance & Healing',
        'Family, Identity & Unspoken Truths',
      ],
      skillsExpertise: [
        'Screenwriting & Story Development',
        'Direction & Visual Storytelling',
        'Acting & Performance Coaching',
        'Production & Set Management',
        'Cross-cultural Collaboration',
        'Teaching & Mentorship',
      ],
      education: 'MFA in Film Directing (2025) — Stony Brook University | BFA in Acting & BA in International Studies — Elon University (2018)',
      contact: {
        email: 'shahi.surya@gmail.com',
        portfolio: 'www.suryashahi.com',
        location: 'New York, USA',
      },
    },
    {
      id: 'sushant-shrestha',
      name: 'Sushant Shrestha',
      role: 'Producer | Resonating Pictures',
      titleRole: 'Producer | Resonating Pictures',
      department: 'Production & Development',
      location: 'Kathmandu, Nepal',
      experience: '10+ Years Experience',
      image: '/images/team-sushant.webp',
      alt: 'Sushant Shrestha — Producer, Resonating Pictures',
      labels: [
        'PRODUCER',
        'RESONATING PICTURES',
        'BERLINALE TALENTS 2025',
        'BUSAN ASIAN FILM SCHOOL',
        'KATHMANDU, NEPAL',
      ],
      shortBio:
        'Nepali film producer with over a decade of experience whose productions have premiered at major international festivals including Busan, Berlin, Oberhausen, Durban, and Seattle.',
      paragraphs: [
        'Sushant Shrestha is a Nepali producer with over a decade of experience in the film industry, beginning his career as a costume designer and assistant director before transitioning into producing. His films have premiered at major international festivals including Busan, Berlin, Oberhausen, Durban, and Seattle. He focuses on authentic stories that explore the cultural, political, and emotional landscapes of South Asia.',
        'A graduate of the Producing Program at the Busan Asian Film School, Sushant has participated in Produire au Sud (France), the Asian Producers Network, Berlinale Talents 2025, and Global Media Makers 2025. He is the co-founder of CHALACHITRA LAB, an initiative dedicated to nurturing South Asian filmmakers and fostering regional collaboration.',
      ],
      approachTitle: "PRODUCER'S PHILOSOPHY",
      approachText:
        '“Powerful stories resonate beyond language, culture, and geography.” Resonating Pictures develops and produces stories that transcend borders, cultures, and languages with international festival prestige.',
      currentProject: {
        title: 'SILENCE BETWEEN US',
        role: 'PRODUCER',
        status: 'In Development',
        desc: 'Bringing extensive experience in international co-productions, festival strategy & market positioning, South Asian storytelling, development & financing pathways, and emerging filmmaker mentorship.',
      },
      featureExperience: {
        title: "SELECTED PRODUCER'S CREDITS",
        role: 'PRODUCER',
        desc: '2022: Wheels On The Bus (Berlin International Film Festival); 2021: Yet Another Winter (Busan International Film Festival); 2020: Ainaa Jhayal Ko Putali (Busan International Film Festival); 2019: Junu Ko Jutta (Oberhausen International Short Film Festival); 2018: Kathaa’72 (Seattle & Durban IFF); The Last Shepherd (Tokyo Docs & DMZ Docs).',
        awards: [
          'Berlinale Talents 2025',
          'Global Media Makers Fellow 2025',
          'Asian Producers Network (Singapore IFF)',
          'Produire au Sud (France, 2021)',
          'Busan Asian Film School Producing Program Graduate',
          'Active member of NAPNet (New Asian Producers Network)',
        ],
      },
      debutWork: {
        title: 'KATHAA’72 (2018)',
        role: 'PRODUCER',
        desc: 'Premiered at Seattle International Film Festival and Durban International Film Festival, launching international festival recognition.',
      },
      storytellingThemes: [
        'South Asian Authentic Storytelling',
        'International Co-productions',
        'Cultural, Political & Emotional Landscapes',
        'Cross-Border Regional Collaboration',
      ],
      skillsExpertise: [
        'International Co-productions',
        'Festival Strategy & Market Positioning',
        'South Asian Storytelling',
        'Development & Financing Pathways',
        'Emerging Filmmaker Mentorship',
        'Industry Networking & Collaboration',
      ],
      education: 'Producing Program Graduate — Busan Asian Film School (AFiS) | Produire au Sud (France) | Berlinale Talents 2025',
      contact: {
        email: 'sushant@resonatingpictures.com',
        portfolio: 'www.resonatingpictures.com',
        location: 'Kathmandu, Nepal',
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
      readTime: '6 min read',
      author: 'Gyanendra Shrestha',
      authorRole: 'Director of Photography',
      excerpt:
        'Navigating sub-zero temperatures, battery depletion at 3,000+ meters, and high-altitude logistics to capture neorealist Himalayan imagery using compact cinema rigs.',
      image: '/images/prakash-real.webp',
      link: '/blog',
      featured: true,
      tags: ['High-Altitude', 'ARRI Alexa', 'Nepal Himalayas', 'Natural Light'],
      specs: {
        camera: 'ARRI Alexa Mini LF',
        lenses: 'ARRI Signature Primes & Custom Anamorphics',
        location: 'Jumla, Karnali Region (2,500m – 3,800m)',
        weather: '-12°C to 5°C with rapid atmospheric shifts',
      },
      content: {
        intro:
          'Filming in Jumla, tucked away in Nepal’s Karnali province, is less about technical perfection and more about physical endurance and respecting the light. At altitudes exceeding 3,000 meters, thin air, unpredictable snowfall, and sub-zero night temperatures test both human resolve and digital sensors to their breaking points.',
        sections: [
          {
            heading: '1. Power Management in Freezing Sub-Zero Air',
            body: 'Standard V-Mount lithium-ion batteries lose up to 40% of their operational discharge capacity in sub-zero alpine conditions. We built insulated thermal heat-wrap pouches with chemically activated hand warmers tucked directly against the cells. Every battery was rotated through heated pelican cases kept near our wood-stove basecamp before being taken out into the snow.',
          },
          {
            heading: '2. The Texture of Natural Himalayan Light',
            body: 'At high altitude, ultraviolet radiation is substantially higher, which can produce harsh blue color casts on digital sensors if not carefully corrected with optical IRND filters. Rather than overpowering the harsh sun with artificial lighting, we leaned into negative fill using large lightweight ultra-bounce frames, letting the stark mountain landscape shape natural contrast on the actors\x27 faces.',
          },
          {
            heading: '3. Minimalist Rigging for Steep Mountain Ridges',
            body: 'When hauling gear up steep ridges where even mountain mules struggle, heavy dollies and complex jib cranes are out of the question. We stripped our ARRI Alexa Mini LF package down to a handheld cage configuration, relying on disciplined body mechanics, carbon-fiber Easyrigs, and ultra-lightweight primes.',
          },
        ],
        pullQuote:
          'In the Himalayas, you don’t control nature. You adapt your optics to its ruthlessness, finding visual truth where comfort ends.',
        takeaways: [
          'Pre-heat lithium batteries in thermal cases before stepping onto freezing mountain sets.',
          'Use high-quality IRND filters to counteract intense alpine UV exposure without color shifts.',
          'Lean into negative fill rather than heavy artificial lighting packages when climbing steep terrains.',
          'Preserve natural skin tones amidst snow bounce by monitoring false color exposure meticulously.',
        ],
      },
    },
    {
      id: 'virtual-production-future',
      title: 'The Rise of Virtual Production: In-Camera VFX Workflows',
      category: 'Tech & Craft',
      date: 'Jul 2026',
      readTime: '7 min read',
      author: 'Bikash Dhakal',
      authorRole: 'Virtual Production Lead',
      excerpt:
        'How real-time LED volumes, synchronized genlock, and Unreal Engine 5 are transforming commercial and narrative storytelling at Multimatte Sydney.',
      image: '/images/multimatte-real.webp',
      link: '/blog',
      featured: false,
      tags: ['Unreal Engine 5', 'ICVFX', 'LED Volume', 'Sydney Stage'],
      specs: {
        engine: 'Unreal Engine 5.4',
        tracking: 'OptiTrack Optical & Mo-Sys StarTracker',
        stage: '270° Curved LED Volume (Multimatte Sydney)',
        display: 'Roe Visual Black Pearl 2.8mm',
      },
      content: {
        intro:
          'The transition from traditional green screen post-production to In-Camera Visual Effects (ICVFX) marks the most significant leap in cinematography since digital sensor adoption. At Multimatte Sydney, we merge physical cinema cameras with real-time photorealistic digital worlds rendered live inside Unreal Engine 5.',
        sections: [
          {
            heading: '1. The Magic of Realistic In-Camera Parallax',
            body: 'When the camera moves in the physical studio, low-latency tracking systems transmit 6-DOF (degrees of freedom) position data into Unreal Engine at 120 FPS. The engine updates the frustum on the LED wall instantly, delivering natural parallax where foreground objects and background digital geometry shift with optical fidelity.',
          },
          {
            heading: '2. Solving the Genlock & Shutter Angle Puzzle',
            body: 'Without frame-accurate genlock between camera sensor readouts, LED processor refresh cycles, and Unreal Engine render threads, tearing and banding artifacts are inevitable. We synchronize all hardware to a central tri-level sync generator, ensuring 24.000 FPS lockstep across camera sensors and display walls.',
          },
          {
            heading: '3. Interactive Lighting That Green Screen Never Had',
            body: 'The greatest triumph of LED volumes is environmental lighting. If a scene takes place in a neon-lit Tokyo street or during a sunset over the Annapurna range, the LED walls cast physically accurate colored light directly onto actors’ skin, wardrobe, and reflective props—eliminating green spill.',
          },
        ],
        pullQuote:
          'Virtual production isn’t about replacing physical locations—it’s about giving directors absolute creative control over light, time of day, and impossible worlds.',
        takeaways: [
          'Lockstep genlock between camera sensors and LED processors is non-negotiable for zero banding.',
          'Real-time parallax empowers actors to react to authentic visual cues rather than green tape markers.',
          'LED volume lighting eliminates post-production chroma fringing and color spill on reflective surfaces.',
          'Pre-visualization in Unreal Engine drastically shortens shoot days and avoids costly on-set delays.',
        ],
      },
    },
    {
      id: 'medical-documentary-ethics',
      title: 'Directing Heart in a Box: Emotion in Clinical Spaces',
      category: 'Directing Craft',
      date: 'Jun 2026',
      readTime: '5 min read',
      author: 'Dinesh Shrestha',
      authorRole: 'Director & Producer',
      excerpt:
        'Balancing clinical sterile precision with profound human drama while documenting pioneering heart transplantation surgeries at St Vincent’s Hospital.',
      image: '/images/heart-in-a-box-real.webp',
      link: '/blog',
      featured: false,
      tags: ['Cinema Verité', 'Documentary', 'Medical Ethics', 'Surgery Directing'],
      specs: {
        camera: 'Sony FX9 & FX6 Cinema Line',
        audio: 'Sanitized Wireless Lectrosonics Packs',
        location: 'St Vincent’s Hospital Sydney Operating Theatres',
        clearance: 'Full Clinical Sterile Certification',
      },
      content: {
        intro:
          'Documenting a human heart being kept alive inside an ex-vivo perfusion device—beating outside a human chest before transplantation—demands an uncompromising ethical stance. In an operating theater at St Vincent\x27s Hospital, cinema grammar must yield to patient safety and surgical sanctity.',
        sections: [
          {
            heading: '1. The Sterile Field as a Creative Boundary',
            body: 'Every piece of equipment brought within two meters of the operating table must undergo strict sterilization protocols. We utilized sterile surgical drapes over compact camera bodies, locked down focal lengths beforehand, and eliminated cable runs completely using encrypted wireless video transmitters.',
          },
          {
            heading: '2. Quiet Observation vs Invasive Spectacle',
            body: 'Surgeons and cardiac nurses operate under extreme cognitive load. A documentary director cannot shout “action” or request a second take when a donor organ arrives on ice. We adopted pure cinema verité techniques: non-verbal eye cues with our camera operator and relying on fast 50mm and 85mm prime lenses to maintain physical distance.',
          },
          {
            heading: '3. The Psychological Weight of the Narrative',
            body: 'The story of heart transplantation is intrinsically dualistic: one family’s sudden grief is inextricably tied to another’s miracle of survival. Treating both sides with dignity without emotional exploitation is the paramount directorial duty.',
          },
        ],
        pullQuote:
          'True documentary cinema in clinical rooms is born not from technical spectacle, but from absolute humility and quiet reverence for human life.',
        takeaways: [
          'Adhere strictly to medical sterile boundaries using specialized hospital-grade drape bags.',
          'Use fast telephoto primes (50mm–85mm) to capture surgical intimacy without entering sterile zones.',
          'Operate with zero noise and non-verbal team coordination to respect surgical concentration.',
          'Frame donor and recipient stories with immense dignity, avoiding sensationalized melodrama.',
        ],
      },
    },
    {
      id: 'anamorphic-vs-spherical',
      title: 'Optical Character: Anamorphic vs Spherical for Himalayan Drama',
      category: 'Tech & Craft',
      date: 'May 2026',
      readTime: '8 min read',
      author: 'Gyanendra Shrestha',
      authorRole: 'Director of Photography',
      excerpt:
        'Why vintage glass coatings, oval bokeh, and controlled horizontal flares elevate emotional tension in remote mountain environments.',
      image: '/images/bts-jumla.jpg',
      link: '/blog',
      featured: false,
      tags: ['Lenses', 'Anamorphic', 'Optical Distortion', 'Film Emulation'],
      specs: {
        lenses: 'Kowa Evolution 2X & Cooke Panchro/i Classic',
        mount: 'PL Mount Cinema Standards',
        sensors: 'Open Gate 4:3 & Large Format 3:2',
        filtration: 'Schneider Hollywood Black Magic 1/8',
      },
      content: {
        intro:
          'Lenses are the emotional brushstrokes of cinema. When framing high-altitude human drama across Nepal\x27s remote mountain villages, the choice between clinical spherical primes and vintage anamorphic glass dictates whether the audience views a travel documentary or feels the internal psychological weight of the characters.',
        sections: [
          {
            heading: '1. The 2X Squeeze and Cinematic Aspect Ratio',
            body: 'Anamorphic lenses compress a 2.39:1 widescreen field of view onto a 4:3 sensor area. This optical compression yields a shallow depth of field along the vertical axis while capturing wide horizontal vistas—allowing intimate close-ups of actors while keeping the imposing mountain valley present in the background.',
          },
          {
            heading: '2. Embracing Optical Imperfections',
            body: 'Modern cinema lenses often strive for clinical edge-to-edge sharpness. However, in neorealist storytelling, subtle barrel distortion, gentle corner falloff (vignetting), and painterly oval bokeh pull the viewer’s eye directly toward the emotional center of the frame.',
          },
          {
            heading: '3. Flares and Himalayan Sunlight',
            body: 'Himalayan sun angles are fierce. Anamorphic elements introduce horizontal streak flares when bright sunbeams glance off snowy ridges. By controlling flag positions and using 1/8 black diffusion, we converted harsh glare into poetic visual texture.',
          },
        ],
        pullQuote:
          'Lenses should never be mathematically clean. The best glass has scars, warmth, and organic soul that mirrors human imperfection.',
        takeaways: [
          'Anamorphic 2X squeeze provides expansive peripheral context without sacrificing intimate portraiture.',
          'Vintage optical coatings introduce organic warmth that softens harsh digital sensor readouts.',
          'Use subtle front matte-box flagging to tame extreme mountain flare without killing anamorphic character.',
          'Test lens sets thoroughly in open-gate shooting modes to inspect edge distortion before field deployment.',
        ],
      },
    },
    {
      id: 'cross-border-coproduction',
      title: 'Australia–Nepal Co-Productions: Navigating Treaties & Terrains',
      category: 'Industry & Logistics',
      date: 'Apr 2026',
      readTime: '6 min read',
      author: 'Bibek Karki',
      authorRole: 'Executive Producer',
      excerpt:
        'A strategic breakdown of international film permits, currency regulations, remote fixer networks, and tier-one festival distribution pipelines.',
      image: '/images/bts-virtual-stage.jpg',
      link: '/blog',
      featured: false,
      tags: ['Co-Production', 'Film Permits', 'Distribution', 'Festival Strategy'],
      specs: {
        corridors: 'Sydney (NSW) ⇄ Kathmandu (Bagmati)',
        treaties: 'Bilateral Cultural & Film Incentive Frameworks',
        festivals: 'Cannes, Berlin, Venice, Busan, Sydney Film Festival',
        compliance: 'Ministry of Information & National Parks Clearance',
      },
      content: {
        intro:
          'Bridging the film industries of Australia and Nepal unlocks an extraordinary creative synergy: world-class post-production and technology infrastructure in Sydney combined with breathtaking raw narrative topography and indigenous talent in South Asia. Yet successful execution demands rigorous legal, financial, and logistical navigation.',
        sections: [
          {
            heading: '1. Clearing Remote Mountain Permits',
            body: 'Shooting in Nepal’s restricted national park zones—such as upper Mustang, Dolpo, or Solukhumbu—involves multiple government clearances, including the Ministry of Information and Communications, local municipal councils, and conservation authorities. Securing permits weeks in advance through bonded local fixers is paramount.',
          },
          {
            heading: '2. Currency Regulations and Financial Structuring',
            body: 'Co-production financing must navigate foreign exchange regulations between the Australian Dollar (AUD) and Nepalese Rupee (NPR). Establishing escrow accounts and partnering with vetted local production entities ensures transparent crew payments and compliance with international tax incentives.',
          },
          {
            heading: '3. Tier-One Film Festival Pathways',
            body: 'International co-productions that successfully weave diaspora and indigenous narratives carry tremendous resonance with festival programmers at Cannes, Berlinale, Venice, and Busan. Early rough-cut screenings with international sales agents must be planned into post-production schedules.',
          },
        ],
        pullQuote:
          'A successful international co-production is 30% creative vision and 70% rigorous cross-border logistics and mutual cultural respect.',
        takeaways: [
          'Engage certified local line producers early to navigate multi-tier national park filming permits.',
          'Structure transparent multi-currency accounting to safeguard international investor capital.',
          'Pair Australian technical supervision with seasoned Sherpa and mountain logistics coordinators.',
          'Target tier-one festival submission windows during early offline editorial assembly.',
        ],
      },
    },
    {
      id: 'soundstage-commercial-workflows',
      title: 'High-Speed Commercial Direction: From Wireless Village to Final Cut',
      category: 'Directing Craft',
      date: 'Mar 2026',
      readTime: '5 min read',
      author: 'Dinesh Shrestha',
      authorRole: 'Commercial Director',
      excerpt:
        'Managing agency client expectations, multicam live monitoring, and lighting setups during 12-hour high-turnaround studio soundstage days.',
      image: '/images/bts-commercial.jpg',
      link: '/blog',
      featured: false,
      tags: ['Commercials', 'Soundstage', 'Agency Workflows', 'Lighting Rigs'],
      specs: {
        stage: 'Stage 4 Soundstage, Sydney',
        cameras: 'Dual RED V-Raptor 8K VV Packages',
        videoVillage: 'Wireless Teradek 4K HDR Zero-Delay',
        clientFeed: 'Encrypted Remote Live Streaming to Agency Executives',
      },
      content: {
        intro:
          'On a commercial soundstage, time is measured in tens of thousands of dollars per hour. The commercial director must operate as a master of dual disciplines: extracting charismatic, truthful performance from actors while keeping agency creatives, client brand directors, and lighting gaffers aligned in real time.',
        sections: [
          {
            heading: '1. The Wireless Video Village Architecture',
            body: 'A clean video village keeps the set calm. We route zero-delay 4K wireless feeds to three distinct monitoring pods: the Director/DOP monitor for lighting and blocking, the Agency monitor calibrated with precise color LUTs, and an encrypted remote web feed for overseas brand stakeholders.',
          },
          {
            heading: '2. Directing Actors Under Tight Clocks',
            body: 'Commercials demand rapid trust. Rather than overwhelming talent with corporate brief directives, we translate brand messaging into visceral human objectives. Doing two rapid exploratory takes before locking into script specifics unlocks unexpected authenticity.',
          },
          {
            heading: '3. Rapid Lighting Turnarounds with DMX Lighting Rigs',
            body: 'Re-lighting a set between wide master shots and punchy product macros can consume hours. By pre-rigging motorized overhead softboxes connected to iPad DMX lighting consoles, our gaffer recalls pre-programmed lighting presets in minutes.',
          },
        ],
        pullQuote:
          'Commercial directing is about making split-second decisions with absolute clarity so that every frame radiates prestige and intention.',
        takeaways: [
          'Separate Director and Client video village monitors to maintain focused on-set communication.',
          'Pre-program overhead studio lights with DMX digital consoles for five-minute setup changes.',
          'Translate corporate agency briefs into clear, active emotional intentions for on-camera talent.',
          'Record synchronized scratch audio and metadata markers to accelerate post-production turnarounds.',
        ],
      },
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
