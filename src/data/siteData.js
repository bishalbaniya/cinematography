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
