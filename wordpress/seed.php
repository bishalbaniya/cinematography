<?php
/**
 * Initial Content Seed for Gyan CineArt Headless WordPress CMS
 * Can be executed via: wp eval-file wordpress/seed.php
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

echo "Starting Gyan CineArt Content Seed...\n";

// 1. Configure Permalinks
global $wp_rewrite;
$wp_rewrite->set_permalink_structure( '/%postname%/' );
$wp_rewrite->flush_rules();
echo "✓ Permalinks set to /%postname%/\n";

// 2. Global Site Settings
$settings = array(
    'brand' => array(
        'name'          => 'GYAN CINEART',
        'tagline'       => 'FILM PRODUCTION SERVICES',
        'heroStatement' => array( 'STORIES', 'BEYOND', 'BORDERS' ),
        'heroSub'       => 'Film Production · Cinematography · Direction',
        'heroTagline'   => 'Turning Ideas into Stories That Inspire',
        'locations'     => 'Sydney (SYD) & Kathmandu (KTM)',
    ),
    'hero' => array(
        'image'      => GYAN_CORE_URL . 'assets/fallback-cinema.svg',
        'imageAvif'  => '',
        'srcsetWebp' => '',
        'srcsetAvif' => '',
        'alt'        => 'Film production behind the scenes — cinematic lighting on set',
    ),
    'nav' => array(
        array( 'label' => 'Home', 'path' => '/' ),
        array( 'label' => 'About', 'path' => '/about' ),
        array( 'label' => 'Services', 'path' => '/services' ),
        array( 'label' => 'Portfolio', 'path' => '/portfolio' ),
        array( 'label' => 'Blog', 'path' => '/blog' ),
        array( 'label' => 'Contact', 'path' => '/contact' ),
    ),
    'stats' => array(
        array( 'id' => 'experience', 'value' => '10+', 'label' => 'YEARS EXPERIENCE' ),
        array( 'id' => 'projects', 'value' => '25+', 'label' => 'PROJECTS COMPLETED' ),
        array( 'id' => 'awards', 'value' => '12+', 'label' => 'AWARDS & NOMINATIONS' ),
        array( 'id' => 'collaborations', 'value' => 'GLOBAL', 'label' => 'COLLABORATIONS' ),
    ),
    'approach' => array(
        array( 'step' => '01', 'title' => 'Concept & Creative Vision', 'desc' => 'Deep-dive story sessions, narrative moodboards, visual treatment, and cinematic concept development tailored to audience resonance.' ),
        array( 'step' => '02', 'title' => 'Pre-Production & Logistics', 'desc' => 'Cross-border location scouting across Nepal and Australia, cast curation, technical shotlisting, and rigorous scheduling.' ),
        array( 'step' => '03', 'title' => 'Production & Acquisition', 'desc' => 'Precision on-set cinematography with high-end ARRI/RED cinema packages, meticulous lighting design, and agile field directing.' ),
        array( 'step' => '04', 'title' => 'Post-Production & Finishing', 'desc' => 'Paced narrative editing, DaVinci Resolve color grading, Dolby Atmos sound design, and custom score integration.' ),
        array( 'step' => '05', 'title' => 'Final Delivery & Distribution', 'desc' => 'Theatrical DCP mastering, HDR streaming deliverables, festival strategy, and high-impact social trailer packages.' ),
    ),
    'values' => array(
        array( 'title' => 'Quality', 'tagline' => 'Excellence in Every Frame', 'description' => 'Uncompromising cinematic standards, from 8K RAW acquisition to meticulously calibrated grading suites.' ),
        array( 'title' => 'Reliability', 'tagline' => 'Rock-Solid Execution', 'description' => 'Dependable cross-continental production management, ensuring deadlines and budgets are rigorously met.' ),
        array( 'title' => 'Availability', 'tagline' => 'Global Readiness', 'description' => 'Agile crews stationed in Sydney and Kathmandu, ready to deploy for international shoots worldwide.' ),
    ),
    'collaboration' => array(
        'headline'    => array( 'AUSTRALIA', '& NEPAL.' ),
        'subheadline' => 'Bridging Creativity Across Borders',
        'description' => 'Bridging creative talent and cinematic resources between Sydney and Kathmandu to create powerful visual stories for global screens.',
        'locations'   => array(
            array( 'city' => 'Sydney', 'code' => 'SYD', 'country' => 'Australia', 'role' => 'Commercial & Post Hub' ),
            array( 'city' => 'Kathmandu', 'code' => 'KTM', 'country' => 'Nepal', 'role' => 'Feature & Location Hub' ),
        ),
        'image'       => '/images/project-01.webp',
        'imageAlt'    => 'International film production route between Sydney and Kathmandu',
    ),
    'contact' => array(
        'heading'        => "LET'S CREATE SOMETHING AMAZING.",
        'subheading'     => "Have a project in mind? We'd love to hear about it. Let's create powerful stories together.",
        'phone'          => '+61 492 368 193',
        'phoneHours'     => 'Available Mon - Fri (9AM - 6PM AEST)',
        'email'          => 'info@gyancineart.com',
        'emailResponse'  => 'We aim to reply within 24 hours.',
        'location'       => 'SYD and KTM',
        'locationDetail' => 'We work across Australia, Nepal, and worldwide.',
    ),
    'social' => array(
        array( 'name' => 'Instagram', 'url' => 'https://instagram.com/gyancineart' ),
        array( 'name' => 'Facebook', 'url' => 'https://facebook.com/gyancineart' ),
        array( 'name' => 'X', 'url' => 'https://x.com/gyancineart' ),
        array( 'name' => 'LinkedIn', 'url' => 'https://linkedin.com' ),
    ),
);
update_option( 'gyan_cineart_settings', $settings );
echo "✓ Global site settings seeded\n";

// 3. Seed Taxonomies (Project Categories)
$categories = array(
    'Feature Film'       => 'Feature film narratives and theatrical releases',
    'Documentary'        => 'Observational and humanistic documentary cinema',
    'Virtual Production' => 'LED stage and Unreal Engine 5 ICVFX',
    'Commercials'        => 'High-impact commercial campaigns and branded media',
);
$category_map = array();
foreach ( $categories as $cat_name => $cat_desc ) {
    $term = term_exists( $cat_name, 'project_category' );
    if ( ! $term ) {
        $term = wp_insert_term( $cat_name, 'project_category', array( 'description' => $cat_desc ) );
    }
    if ( ! is_wp_error( $term ) ) {
        $category_map[$cat_name] = (int) $term['term_id'];
    }
}
echo "✓ Project categories seeded\n";

// 4. Seed Projects
$projects = array(
    array(
        'id'                => 'prakash',
        'number'            => '01',
        'title'             => 'Prakash (2022)',
        'role'              => 'Associate Director & Production Coordination',
        'category'          => 'Feature Film · Social Drama',
        'tag'               => 'Feature Film',
        'director'          => 'Dinesh Raut',
        'producer'          => 'Mahendra Adhikari / Binish Entertainment',
        'location'          => 'Jumla, Karnali Region, Nepal',
        'year'              => '2022',
        'runtime'           => '135 Mins',
        'cameraOptics'      => 'ARRI Alexa Mini LF · Ultra Primes',
        'trailerYoutubeUrl' => 'https://www.youtube.com/embed/GCaqNxKXwNw?autoplay=1&rel=0&modestbranding=1',
        'description'       => 'A critically acclaimed social drama following a young man from a remote Himalayan village who dreams of becoming a schoolteacher, battling systemic barriers, institutional corruption, and caste prejudice in Nepal’s rugged Karnali region.',
        'impact'            => 'Winner of 4 National Film Awards (including Best Actor & Best Cinematography), Dcine Award 2024, and official selection across international film festivals. Celebrated for raw neorealist cinematography in harsh high-altitude terrain.',
        'highlights'        => array(
            'High-altitude Himalayan location filming in remote Jumla',
            'Naturalistic subtext-driven actor rehearsal process',
            'Complex on-set logistics managing local village communities and mountain weather extremes',
            'Theatrical 4K master color finishing and international theatrical distribution',
        ),
        'tools'             => array( 'ARRI Alexa Mini LF', 'Ultra Primes', 'High-Altitude Rigging', 'DCI 4K DCP' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-jumla.webp', 'caption' => 'High-Altitude ARRI Rigging in Jumla' ),
            array( 'src' => '/images/prakash-real.webp', 'caption' => 'On-Location Directorial Unit & Mountain Community Logistics' ),
            array( 'src' => '/images/project-01.webp', 'caption' => 'High Himalayan Mountain Ridge Logistics' ),
            array( 'src' => '/images/bts-heart-box.webp', 'caption' => 'Cinema Verité Field Rigging' ),
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'Directorial Coaching & Scene Rehearsals' ),
            array( 'src' => '/images/hero.webp', 'caption' => 'Atmospheric Lighting & Mountain Blocking' ),
        ),
        'image'             => '/images/prakash-real.webp',
        'imagePosition'     => 'top center',
        'alt'               => 'Prakash (2022) — Associate Director Gyan Thapa on location in Jumla',
        'featured'          => true,
        'order'             => 1,
    ),
    array(
        'id'                => 'heart-in-a-box',
        'number'            => '02',
        'title'             => 'Heart in a Box',
        'role'              => 'Director, Filmmaker & Cinematographer',
        'category'          => 'Documentary · Medical Science',
        'tag'               => 'Documentary',
        'director'          => 'Gyan Thapa',
        'producer'          => 'Gyan CineArt & Independent Media',
        'location'          => 'St Vincent’s Hospital, Sydney, Australia',
        'year'              => '2015',
        'runtime'           => '48 Mins',
        'cameraOptics'      => 'Cinema Verité Rig · Low-Light Master Primes',
        'description'       => 'Chronicles the groundbreaking journey of A/Prof. Kumud Dhital, pioneering Cardiothoracic and Transplant Surgeon at St Vincent’s Hospital Sydney, known worldwide for revolutionary heart transplantations from DCD (donation after circulatory death) donors.',
        'impact'            => 'An emotionally gripping medical documentary celebrated for bridging groundbreaking surgical science with profound human triumphs, donor family empathy, and ethical questions.',
        'highlights'        => array(
            'Sensitive observational cinema verité inside sterile cardiac operating theatres',
            'Human-first storytelling connecting groundbreaking cardiac science with donor families',
            'Naturalistic low-light cinematography under complex hospital lighting conditions',
            'In-depth interviews with pioneering transplant surgeon A/Prof. Kumud Dhital',
        ),
        'tools'             => array( 'Cinema Verité Camera Rig', 'Prime Glass', 'Live Operating Suite Audio', 'DaVinci Resolve' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-heart-box.webp', 'caption' => 'Cinema Verité Inside St Vincent’s Cardiac Surgical Theatre' ),
            array( 'src' => '/images/heart-in-a-box-real.webp', 'caption' => 'Sterile Operating Environment & Observational Cinematography' ),
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'Hospital Unit Production Logistics & Sound Monitoring' ),
            array( 'src' => '/images/hero-1.webp', 'caption' => 'Surgeon Interview Setup & Precision Low-Light Keying' ),
            array( 'src' => '/images/bts-virtual-stage.webp', 'caption' => 'Medical Case Study Optical Review' ),
            array( 'src' => '/images/multimatte-real.webp', 'caption' => 'Directorial Monitoring Station' ),
        ),
        'image'             => '/images/heart-in-a-box-real.webp',
        'imagePosition'     => 'center',
        'alt'               => 'Documentary Heart in a Box — St Vincent’s Hospital Sydney',
        'featured'          => true,
        'order'             => 2,
    ),
    array(
        'id'                => 'multimatte',
        'number'            => '03',
        'title'             => 'Multimatte Virtual Studio & ICVFX',
        'role'              => 'Virtual Production Director',
        'category'          => 'Virtual Production · Unreal Engine 5',
        'tag'               => 'Virtual Production',
        'director'          => 'Gyan Thapa',
        'producer'          => 'Multimatte & QE Studio',
        'location'          => 'Sydney, Australia & Multimatte Stage',
        'year'              => '2023–Present',
        'runtime'           => 'Studio Directorate',
        'cameraOptics'      => 'RED V-Raptor · OptiTrack Real-Time Tracking',
        'description'       => 'Pioneering virtual production pipelines integrating Epic Games Unreal Engine 5 with live-action cinema lighting and optics. Directing real-time in-camera visual effects (ICVFX) on LED volume stages for commercial campaigns and narrative projects.',
        'impact'            => 'Integrated Nepal’s first RED Authorized rental house workflow with cutting-edge LED volume virtual stages, drastically compressing production cycles while elevating visual fidelity.',
        'highlights'        => array(
            'Photorealistic 3D environment simulation in Unreal Engine 5',
            'In-Camera Visual Effects (ICVFX) with zero green-screen spill',
            'Real-time OptiTrack camera tracking with matched optical parallax',
            'Multi-location cinematic setups within a single controlled soundstage',
        ),
        'tools'             => array( 'Unreal Engine 5', 'RED V-Raptor', 'LED Volume Stages', 'OptiTrack', 'DMX Lighting' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-virtual-stage.webp', 'caption' => 'Real-Time ICVFX on Curved LED Volume' ),
            array( 'src' => '/images/multimatte-real.webp', 'caption' => 'OptiTrack Optical Sensor Alignment & Director Station' ),
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'High-End Studio Multicam Setup & Wireless Video Village' ),
            array( 'src' => '/images/hero.webp', 'caption' => 'Unreal Engine 5 Real-Time Rendering Calibration' ),
            array( 'src' => '/images/bts-heart-box.webp', 'caption' => 'Studio Audio Monitoring & Zero-Latency Video Feed' ),
            array( 'src' => '/images/hero-1.webp', 'caption' => 'Interactive LED Lighting Synchronized with Camera Tracker' ),
        ),
        'image'             => '/images/multimatte-real.webp',
        'imagePosition'     => 'center',
        'alt'               => 'Creative Direction at Multimatte — Virtual Production Studio',
        'featured'          => true,
        'order'             => 3,
    ),
    array(
        'id'                => 'silence-between-us',
        'number'            => '04',
        'title'             => 'Silence Between Us',
        'role'              => 'Writer & Director',
        'category'          => 'Feature Film · Diaspora Drama',
        'tag'               => 'Feature Film',
        'director'          => 'Gyan Thapa',
        'producer'          => 'Gyan CineArt / Australian Packaging',
        'location'          => 'Sydney (Australia) & Kathmandu (Nepal)',
        'year'              => 'In Development',
        'runtime'           => '110 Mins (Projected)',
        'cameraOptics'      => 'Large Format Cinema Optics · Anamorphic Package',
        'description'       => 'An emotionally resonant Australian feature drama exploring migration, family relationships, mental health, masculinity, and generational trauma within the contemporary Nepali-Australian diaspora community.',
        'impact'            => 'Endorsed by Australian Directors Guild (ADG) development frameworks, designed for premier international film festival circuits and theatrical release across Australia and South Asia.',
        'highlights'        => array(
            'Original screenplay grounded in deep cultural and emotional subtext',
            'Cross-border filming infrastructure connecting Sydney urban settings with Nepal heritage',
            'Naturalistic rehearsal framework focusing on unspoken emotional distance',
            'Targeted international festival and theatrical release pathways',
        ),
        'tools'             => array( 'Final Draft', 'Directorial Rehearsal Methods', 'Anamorphic Cinema Glass', '4K Master' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'Directorial Actor Coaching & Rehearsal Framework' ),
            array( 'src' => '/images/hero.webp', 'caption' => 'Cinematic Mood Board & Visual Atmosphere Development' ),
            array( 'src' => '/images/bts-virtual-stage.webp', 'caption' => 'Pre-Production Stage Walkthrough' ),
            array( 'src' => '/images/hero-1.webp', 'caption' => 'Sydney Urban Location Scouting' ),
            array( 'src' => '/images/project-01.webp', 'caption' => 'Diaspora Character Scene Blocking' ),
            array( 'src' => '/images/prakash-real.webp', 'caption' => 'Cross-Border Camera Package Evaluation' ),
        ),
        'image'             => '/images/hero.webp',
        'imagePosition'     => 'center',
        'alt'               => 'Silence Between Us — Feature Film in Development',
        'featured'          => true,
        'order'             => 4,
    ),
    array(
        'id'                => 'commercial-campaigns',
        'number'            => '05',
        'title'             => 'Commercial & Branded Media Campaigns',
        'role'              => 'Commercial Director & Cinematographer',
        'category'          => 'Commercials · Brand Anthems',
        'tag'               => 'Commercials',
        'director'          => 'Gyan Thapa',
        'producer'          => 'Sydney Advertising Studios & QE Studio',
        'location'          => 'Sydney, NSW, Australia',
        'year'              => '2021–Present',
        'runtime'           => 'Multi-Format Deliverables',
        'cameraOptics'      => 'RED Komodo & ARRI Alexa Mini · Studio Multicam',
        'description'       => 'Directing and cinematography for high-impact commercial campaigns, executive profiles, corporate documentaries, and brand narratives developed for leading advertising agencies and enterprise clients.',
        'impact'            => 'Delivering high audience engagement through cinematic visual scale, tight narrative structure, and high-turnaround multi-platform broadcast deliveries.',
        'highlights'        => array(
            'Director treatments, storyboard ideation, and agency pitch decks',
            'Multicam studio lighting rigs and narrative-driven commercial montage',
            'DaVinci Resolve custom look development for luxury and tech brands',
            'Multi-aspect ratio deliverables (16:9, 9:16, 1:1, 4:5) for global distribution',
        ),
        'tools'             => array( 'RED Komodo', 'ARRI Alexa Mini', 'DaVinci Resolve Studio', 'Studio Lighting Rigs' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'High-End Studio Multicam Setup & Wireless Video Village' ),
            array( 'src' => '/images/hero-1.webp', 'caption' => 'Brand Narrative Framing & Optical Look Development' ),
            array( 'src' => '/images/bts-virtual-stage.webp', 'caption' => 'LED Volume Keying & Interactive Lighting Rig' ),
            array( 'src' => '/images/multimatte-real.webp', 'caption' => 'Real-Time Client Village & Director Monitored Feeds' ),
            array( 'src' => '/images/bts-heart-box.webp', 'caption' => 'Commercial Precision Lighting Setup' ),
            array( 'src' => '/images/hero.webp', 'caption' => 'Motion Control Track & High-Speed Optical Capture' ),
        ),
        'image'             => '/images/hero-1.webp',
        'imagePosition'     => 'center',
        'alt'               => 'Commercial & Branded Visual Media — Sydney Advertising Studios',
        'featured'          => true,
        'order'             => 5,
    ),
    array(
        'id'                => 'himalayan-expeditions',
        'number'            => '06',
        'title'             => 'High-Altitude Himalayan Cinema Logistics',
        'role'              => 'Cinematographer & Field Coordinator',
        'category'          => 'Documentary · Remote Expeditions',
        'tag'               => 'Documentary',
        'director'          => 'Field Expedition Team',
        'producer'          => 'Gyan CineArt & Multimatte Logistics',
        'location'          => 'Karnali Region & Jumla, Nepal',
        'year'              => '2022–2024',
        'runtime'           => 'Expedition Capture',
        'cameraOptics'      => 'Ruggedized RED Rigging · Extreme Weather Optics',
        'description'       => 'Specialized high-altitude remote filmmaking capturing rugged Himalayan environments under sub-zero temperatures, thin atmospheric oxygen, and challenging off-grid mountain terrain.',
        'impact'            => 'Demonstrated operational mastery in extreme environments, combining rugged logistical resilience with uncompromising cinema aesthetics.',
        'highlights'        => array(
            'Off-grid power generation and battery conditioning in sub-zero climates',
            'High-altitude packable cinema rigs with custom optical weatherproofing',
            'Location permits, mountain community liaison, and local Sherpa coordination',
            'Raw natural lighting capture across high Himalayan mountain passes',
        ),
        'tools'             => array( 'Ruggedized RED Packages', 'Solar Generator Stations', 'Local Fixer Network', 'Drone 4K HDR' ),
        'btsGallery'        => array(
            array( 'src' => '/images/bts-jumla.webp', 'caption' => 'Field Expedition Camera Unit on Steep Mountain Terrain' ),
            array( 'src' => '/images/project-01.webp', 'caption' => 'Remote Himalayan Location Logistics & Cultural Engagement' ),
            array( 'src' => '/images/prakash-real.webp', 'caption' => 'High-Altitude Cold Weather Battery Conditioning' ),
            array( 'src' => '/images/hero.webp', 'caption' => 'Karnali Valley Wide-Vista Packable Cinema Rigging' ),
            array( 'src' => '/images/bts-heart-box.webp', 'caption' => 'Sub-Zero Optical Maintenance & Fog-Resistant Filters' ),
            array( 'src' => '/images/bts-commercial.webp', 'caption' => 'Mountain Community Liaison & Sherpa Unit Coordination' ),
        ),
        'image'             => '/images/project-01.webp',
        'imagePosition'     => 'center',
        'alt'               => 'High-Altitude Himalayan Cinema Expedition — Karnali Region, Nepal',
        'featured'          => true,
        'order'             => 6,
    ),
);

foreach ( $projects as $p ) {
    $existing = get_page_by_path( $p['id'], OBJECT, 'projects' );
    $post_data = array(
        'post_title'   => $p['title'],
        'post_name'    => $p['id'],
        'post_content' => $p['description'],
        'post_status'  => 'publish',
        'post_type'    => 'projects',
    );
    if ( $existing ) {
        $post_data['ID'] = $existing->ID;
        $post_id = wp_update_post( $post_data );
    } else {
        $post_id = wp_insert_post( $post_data );
    }

    if ( ! is_wp_error( $post_id ) ) {
        update_post_meta( $post_id, 'project_number', $p['number'] );
        update_post_meta( $post_id, 'role', $p['role'] );
        update_post_meta( $post_id, 'category_label', $p['category'] );
        update_post_meta( $post_id, 'tag', $p['tag'] );
        update_post_meta( $post_id, 'director', $p['director'] );
        update_post_meta( $post_id, 'producer', $p['producer'] );
        update_post_meta( $post_id, 'location', $p['location'] );
        update_post_meta( $post_id, 'year', $p['year'] );
        update_post_meta( $post_id, 'runtime', $p['runtime'] );
        update_post_meta( $post_id, 'camera_optics', $p['cameraOptics'] );
        update_post_meta( $post_id, 'trailer_youtube_url', $p['trailerYoutubeUrl'] ?? '' );
        update_post_meta( $post_id, 'impact', $p['impact'] );
        update_post_meta( $post_id, 'highlights', json_encode( $p['highlights'] ) );
        update_post_meta( $post_id, 'tools', json_encode( $p['tools'] ) );
        update_post_meta( $post_id, 'bts_gallery', json_encode( $p['btsGallery'] ) );
        update_post_meta( $post_id, 'image_url', $p['image'] );
        update_post_meta( $post_id, 'image_position', $p['imagePosition'] );
        update_post_meta( $post_id, 'alt_text', $p['alt'] );
        update_post_meta( $post_id, 'featured', $p['featured'] ? 1 : 0 );
        update_post_meta( $post_id, 'display_order', $p['order'] );

        if ( isset( $category_map[$p['tag']] ) ) {
            wp_set_object_terms( $post_id, array( $category_map[$p['tag']] ), 'project_category' );
        }
    }
}
echo "✓ " . count( $projects ) . " Projects seeded\n";

// 5. Seed People
$people = array(
    array(
        'id'                 => 'gyan-thapa',
        'name'               => 'Gyan Thapa',
        'role'               => 'Writer • Director • Filmmaker',
        'titleRole'          => 'Writer • Director • Filmmaker',
        'department'         => 'Direction & Screenwriting',
        'location'           => 'Sydney, NSW, Australia',
        'experience'         => '10+ Years Experience',
        'image'              => '/images/team-gyan.webp',
        'alt'                => 'Gyan Thapa — Writer, Director and Filmmaker',
        'labels'             => array( 'WRITER', 'DIRECTOR', 'FILMMAKER', 'ASSOCIATE DIRECTOR — PRAKASH', 'SYDNEY & KATHMANDU' ),
        'shortBio'           => 'Sydney-based filmmaker and storyteller passionate about creating emotionally authentic cinema that explores family, migration, identity, and human connection.',
        'paragraphs'         => array(
            'Sydney-based filmmaker and storyteller passionate about creating emotionally authentic cinema that explores family, migration, identity, and human connection.',
            'With experience across feature film production and international collaborations, I bring a grounded understanding of both creative and practical filmmaking. My work focuses on intimate, character-driven stories that bridge cultures and generations.',
        ),
        'approachTitle'      => "DIRECTOR'S APPROACH",
        'approachText'       => 'I believe the most powerful stories are found in the quiet moments between people—the emotions left unspoken, the relationships shaped by memory, and the choices that define who we become. My filmmaking approach is naturalistic and character-focused, creating emotionally immersive experiences that allow audiences to connect deeply with the characters on screen.',
        'currentProject'     => array(
            'title'  => 'SILENCE BETWEEN US',
            'role'   => 'WRITER, DIRECTOR',
            'status' => 'In Development',
            'desc'   => 'An Australian feature drama exploring migration, family relationships, mental health, masculinity, and generational trauma within the Nepali-Australian community. Currently in development for Australian and international audiences, with a focus on authentic storytelling and emotional truth.',
        ),
        'featureExperience'  => array(
            'title'  => 'PRAKASH (2022)',
            'role'   => 'ASSOCIATE DIRECTOR / PRODUCTION TEAM',
            'desc'   => 'Contributed throughout development, location scouting, principal photography, production coordination, and post-production support. Worked closely with the director, cast, and production team across remote filming environments, supporting continuity, scheduling, actor coordination, and on-set operations.',
            'awards' => array(
                'National Film Award 2079',
                'Dcine Award 2024',
                'Cine Circle Award 2079',
                'PIM Nepal Film Festival 2022',
                'Spiny Babbler International Film Festival 2023',
                'Nepal Rural Film Festival (NERUFF) 2023',
            ),
        ),
        'debutWork'          => array(
            'title' => 'HEART IN A BOX (2015)',
            'role'  => 'DEBUT DOCUMENTARY',
            'desc'  => 'The remarkable journey of A/Prof. Kumud Dhital, pioneering surgeon whose innovations in heart transplantation continue to save countless lives.',
        ),
        'storytellingThemes' => array(
            'Family & Generational Relationships',
            'Migration & Belonging',
            'Identity & Cultural Connection',
            'Mental Health & Healing',
            'Masculinity & Vulnerability',
            'Socially Relevant Human Stories',
        ),
        'skillsExpertise'    => array(
            'Screenwriting & Story Development',
            'Story Structure & Character Development',
            'Directing Actors',
            'Production Coordination',
            'Visual Storytelling',
            'Feature Film Workflow',
            'Production Development',
        ),
        'education'          => 'Bachelor of Film, Cinema & Interactive Media — Academy of Interactive Technology (AIT), Sydney',
        'contact'            => array(
            'email'     => 'gyan.cineart@gmail.com',
            'portfolio' => 'www.gyanthapa.com',
            'location'  => 'Sydney, NSW, Australia',
        ),
        'order'              => 1,
    ),
    array(
        'id'                 => 'manoj-adhikari',
        'name'               => 'Manoj Adhikari',
        'role'               => 'Executive Producer • Producer • Director',
        'titleRole'          => 'Executive Producer • Producer • Director',
        'department'         => 'Executive Production & Direction',
        'location'           => 'Sydney, Australia',
        'experience'         => '15+ Years Experience',
        'image'              => '/images/team-manoj.webp',
        'alt'                => 'Manoj Adhikari — Executive Producer, Producer and Director',
        'labels'             => array( 'EXECUTIVE PRODUCER', 'PRODUCER', 'DIRECTOR', 'AUSTRALIAN DIRECTORS GUILD', 'SYDNEY & NEPAL' ),
        'shortBio'           => 'Australian-Nepali filmmaker, producer, and director with more than 15 years of experience across feature films, independent productions, distribution, and international co-productions.',
        'paragraphs'         => array(
            'Manoj Adhikari is an Australian-Nepali filmmaker, producer, and director with more than 15 years of experience across feature films, independent productions, film distribution, and event management. He has worked in key leadership roles spanning directing, executive producing, line producing, and production management across Nepal and Australia.',
            'As a long-standing member of both the Film Directors’ Guild of Nepal and the Australian Directors’ Guild, Manoj brings extensive industry knowledge, international collaboration experience, and a strong understanding of independent film financing and production.',
        ),
        'approachTitle'      => "PRODUCER'S APPROACH",
        'approachText'       => 'Combining creative leadership with practical production expertise to build sustainable pathways for international co-productions, strategic partnerships, funding access, and global festival distribution.',
        'currentProject'     => array(
            'title'  => 'SILENCE BETWEEN US',
            'role'   => 'EXECUTIVE PRODUCER',
            'status' => 'In Development',
            'desc'   => 'Supporting the development, packaging, financing strategy, and international collaboration of Silence Between Us, helping position the project for Australian and international funding opportunities, festival pathways, and market engagement.',
        ),
        'featureExperience'  => array(
            'title'  => "SELECTED PRODUCER'S CREDITS",
            'role'   => 'DIRECTOR / PRODUCER / LINE PRODUCER',
            'desc'   => 'Purpala (Ongoing — Director), Sunkeshari (2017 — Executive Producer), Dokha (2022 — Producer), Happy New Year (2016 — Line Producer), The Winner (2014–2016 — Line Producer), Ritu (2011–2014 — Director).',
            'awards' => array(
                "Member — Film Directors' Guild of Nepal",
                "Member — Australian Directors' Guild",
                'Judge — Nepali Cinema Script Writing Competition',
                'Film Distributor & Event Organiser',
            ),
        ),
        'debutWork'          => array(
            'title' => 'RITU (2011–2014)',
            'role'  => 'DIRECTOR',
            'desc'  => 'Groundbreaking romantic feature film produced and directed across Australian locations, bridging Diaspora cinema with South Asian audiences.',
        ),
        'storytellingThemes' => array(
            'Australian & International Co-Production',
            'Strategic Partnerships & Funding Access',
            'Festival Pathways & Global Distribution',
            'Cross-Cultural Diaspora Narratives',
        ),
        'skillsExpertise'    => array(
            'Executive Producing',
            'Feature Film Production',
            'Production Management',
            'Film Development',
            'Team Leadership',
            'International Co-Productions',
            'Distribution & Marketing',
            'Festival Strategy',
        ),
        'education'          => "Member of Australian Directors' Guild & Film Directors' Guild of Nepal",
        'contact'            => array(
            'phone'     => '0404 200 708',
            'email'     => 'linkingmanoj@gmail.com',
            'location'  => 'Sydney, Australia',
        ),
        'order'              => 2,
    ),
    array(
        'id'                 => 'bibek-khadka',
        'name'               => 'Bibek Khadka',
        'role'               => 'Director of Photography (DOP)',
        'titleRole'          => 'Director of Photography (DOP)',
        'department'         => 'Cinematography & Visual Direction',
        'location'           => 'Kathmandu, Nepal',
        'experience'         => '10+ Years Experience',
        'image'              => '/images/team-bibek.webp',
        'alt'                => 'Bibek Khadka — Director of Photography (DOP)',
        'labels'             => array( 'DIRECTOR OF PHOTOGRAPHY', 'CINEMATOGRAPHER', 'NATURALISTIC LIGHTING', 'DOCUMENTARY REALISM', 'KATHMANDU & GLOBAL' ),
        'shortBio'           => 'Kathmandu-based cinematographer known for his naturalistic visual style and emotionally driven imagery across acclaimed feature films, documentaries, and international productions.',
        'paragraphs'         => array(
            'Bibek Khadka is a Kathmandu-based cinematographer with experience across feature films, documentaries, commercials, and international productions. Known for his naturalistic visual style and emotionally driven imagery, he brings a strong understanding of visual storytelling, composition, and cinematic mood.',
            'His work includes the acclaimed Nepali feature Julebi (2023) as Director of Photography, the award-winning documentary The Last Shepherd, and multiple narrative and documentary productions across Nepal and international collaborations that explore authentic human stories through visually immersive cinematography.',
        ),
        'approachTitle'      => 'VISUAL APPROACH',
        'approachText'       => '“Great cinematography doesn’t just show a story — it lets audiences feel it.” Rooted in naturalistic cinematography, character-driven storytelling, documentary realism, and emotional visual language.',
        'currentProject'     => array(
            'title'  => 'SILENCE BETWEEN US',
            'role'   => 'DIRECTOR OF PHOTOGRAPHY',
            'status' => 'In Development',
            'desc'   => 'Responsible for developing and executing the film’s visual language across all stages of production, creating a cinematic style that supports the story’s themes of family, migration, identity, memory, and healing.',
        ),
        'featureExperience'  => array(
            'title'  => 'SELECTED CINEMATOGRAPHY CREDITS',
            'role'   => 'DIRECTOR OF PHOTOGRAPHY (DOP)',
            'desc'   => 'Sinner (2026 — DOP, Nepal IFF Selection), Julebi (2023 — Feature Film DOP), Lori: Melancholy of My Mother’s Lullabies (2022 — Camera Operator, Festival de Cannes Special Mention), Crime Patrol: Modus Operandi (2022 — TV Series DOP), Kalli (2016 — DOP). Ongoing: Family Matter (Dir. Surya Shahi), The Last Shepherd, Tamul, Kinara.',
            'awards' => array(
                'Festival De Cannes 2022 — Winner "Special Mention Award" (Lori)',
                'Tokyo Docs 2024 — Winner Al Jazeera Co-Production Award',
                'DMZ Docs 2025 — Winner DMZ Docs Excellence Award',
                'Kolkata International Film Festival 2023 — Official Selection',
                'Nepal International Film Festival 2024 & 2026 — Official Selection',
            ),
        ),
        'debutWork'          => array(
            'title' => 'KALLI (2016)',
            'role'  => 'DIRECTOR OF PHOTOGRAPHY',
            'desc'  => 'Narrative Short — Official Selection at Ekadeshma International Short Film Festival 2016.',
        ),
        'storytellingThemes' => array(
            'Naturalistic Cinematography',
            'Character-Driven Visual Storytelling',
            'Documentary Realism',
            'Emotional Visual Language',
            'Location-Based Himalayan Filmmaking',
        ),
        'skillsExpertise'    => array(
            'Feature Film & Documentary Workflow',
            'Naturalistic Cinematography',
            'Character-Driven Storytelling',
            'Location-Based Filmmaking',
            'Colour & Mood Creation',
            'Collaboration & Teamwork',
        ),
        'education'          => 'Professional Cinematography & Camera Systems Certification — Kathmandu, Nepal',
        'contact'            => array(
            'email'     => 'bibek.cinematographer@gmail.com',
            'portfolio' => 'www.bibekkhadka.com',
            'location'  => 'Kathmandu, Nepal',
        ),
        'order'              => 3,
    ),
    array(
        'id'                 => 'surya-shahi',
        'name'               => 'Surya Shahi',
        'role'               => 'Screenwriter • Director • Actor • Producer',
        'titleRole'          => 'Screenwriter • Director • Actor • Producer',
        'department'         => 'Direction & Screenwriting',
        'location'           => 'New York, USA',
        'experience'         => '8+ Years Experience',
        'image'              => '/images/team-surya.webp',
        'alt'                => 'Surya Shahi — Screenwriter, Director, Actor and Producer',
        'labels'             => array( 'SCREENWRITER', 'DIRECTOR', 'ACTOR', 'BERLINALE ALUM', 'NEW YORK & NEPAL' ),
        'shortBio'           => 'New York-based screenwriter, director, and actor with an MFA in Film Directing from Stony Brook University; Berlinale Generation KPlus premiering auteur filmmaker.',
        'paragraphs'         => array(
            'Surya Shahi is a screenwriter, director, and actor based in New York, USA. He holds an MFA in Film Directing (2025) from Stony Brook University and a BFA in Acting with a BA in International Studies from Elon University (2018).',
            'He has worked across a range of creative and production roles, including assistant director, casting director, acting coach, and producer. His directorial debut, Wheels on the Bus, premiered at the Berlin International Film Festival in 2022 and received multiple national and international awards.',
            'He has taught undergraduate film courses at Stony Brook University and acting at the International College of Film Studies, Oscar, Kathmandu, Nepal. Surya is currently in post-production on his debut feature film, Family Matter.',
        ),
        'approachTitle'      => "DIRECTOR & WRITER'S VISION",
        'approachText'       => '“Stories have the power to connect, heal, and transform the way we see the world.” Bringing strong storytelling instincts, visual sensitivity, and a deep understanding of character-driven narratives.',
        'currentProject'     => array(
            'title'  => 'SILENCE BETWEEN US',
            'role'   => 'WRITER',
            'status' => 'In Development',
            'desc'   => 'Writing and story development for Silence Between Us, crafting authentic character-driven narratives, emotional resonance, and cross-cultural perspective with strong discipline.',
        ),
        'featureExperience'  => array(
            'title'  => "SELECTED WRITER'S CREDITS",
            'role'   => 'WRITER & DIRECTOR',
            'desc'   => '2023: Beneath The Moonlight — Student project for Master Degree in the US; 2022: Wheels On The Bus — Berlin International Film Festival; 2017: A Curious Girl — Best Film Generation KPlus, Berlin International Film Festival. Debut feature Family Matter currently in post-production.',
            'awards' => array(
                '72nd Internationale Filmfestspiele Berlin — Generation KPlus 2022',
                'National Film Award — Best Short Film 2022',
                'Kathmandu International Mountain Film Festival (KIMFF) — Best Fiction 2022',
            ),
        ),
        'debutWork'          => array(
            'title' => 'A CURIOUS GIRL (2017)',
            'role'  => 'WRITER & DIRECTOR',
            'desc'  => 'Won Best Film Generation KPlus at the Berlin International Film Festival, garnering international critical acclaim.',
        ),
        'storytellingThemes' => array(
            'Character-Driven Narratives',
            'Cross-Cultural Exploration',
            'Emotional Resonance & Healing',
            'Family, Identity & Unspoken Truths',
        ),
        'skillsExpertise'    => array(
            'Screenwriting & Story Development',
            'Direction & Visual Storytelling',
            'Acting & Performance Coaching',
            'Production & Set Management',
            'Cross-cultural Collaboration',
            'Teaching & Mentorship',
        ),
        'education'          => 'MFA in Film Directing (2025) — Stony Brook University | BFA in Acting & BA in International Studies — Elon University (2018)',
        'contact'            => array(
            'email'     => 'shahi.surya@gmail.com',
            'portfolio' => 'www.suryashahi.com',
            'location'  => 'New York, USA',
        ),
        'order'              => 4,
    ),
    array(
        'id'                 => 'sushant-shrestha',
        'name'               => 'Sushant Shrestha',
        'role'               => 'Producer | Resonating Pictures',
        'titleRole'          => 'Producer | Resonating Pictures',
        'department'         => 'Production & Development',
        'location'           => 'Kathmandu, Nepal',
        'experience'         => '10+ Years Experience',
        'image'              => '/images/team-sushant.webp',
        'alt'                => 'Sushant Shrestha — Producer, Resonating Pictures',
        'labels'             => array( 'PRODUCER', 'RESONATING PICTURES', 'BERLINALE TALENTS 2025', 'BUSAN ASIAN FILM SCHOOL', 'KATHMANDU, NEPAL' ),
        'shortBio'           => 'Nepali film producer with over a decade of experience whose productions have premiered at major international festivals including Busan, Berlin, Oberhausen, Durban, and Seattle.',
        'paragraphs'         => array(
            'Sushant Shrestha is a Nepali producer with over a decade of experience in the film industry, beginning his career as a costume designer and assistant director before transitioning into producing. His films have premiered at major international festivals including Busan, Berlin, Oberhausen, Durban, and Seattle. He focuses on authentic stories that explore the cultural, political, and emotional landscapes of South Asia.',
            'A graduate of the Producing Program at the Busan Asian Film School, Sushant has participated in Produire au Sud (France), the Asian Producers Network, Berlinale Talents 2025, and Global Media Makers 2025. He is the co-founder of CHALACHITRA LAB, an initiative dedicated to nurturing South Asian filmmakers and fostering regional collaboration.',
        ),
        'approachTitle'      => "PRODUCER'S PHILOSOPHY",
        'approachText'       => '“Powerful stories resonate beyond language, culture, and geography.” Resonating Pictures develops and produces stories that transcend borders, cultures, and languages with international festival prestige.',
        'currentProject'     => array(
            'title'  => 'SILENCE BETWEEN US',
            'role'   => 'PRODUCER',
            'status' => 'In Development',
            'desc'   => 'Bringing extensive experience in international co-productions, festival strategy & market positioning, South Asian storytelling, development & financing pathways, and emerging filmmaker mentorship.',
        ),
        'featureExperience'  => array(
            'title'  => "SELECTED PRODUCER'S CREDITS",
            'role'   => 'PRODUCER',
            'desc'   => '2022: Wheels On The Bus (Berlin International Film Festival); 2021: Yet Another Winter (Busan International Film Festival); 2020: Ainaa Jhayal Ko Putali (Busan International Film Festival); 2019: Junu Ko Jutta (Oberhausen International Short Film Festival); 2018: Kathaa’72 (Seattle & Durban IFF); The Last Shepherd (Tokyo Docs & DMZ Docs).',
            'awards' => array(
                'Berlinale Talents 2025',
                'Global Media Makers Fellow 2025',
                'Asian Producers Network (Singapore IFF)',
                'Produire au Sud (France, 2021)',
                'Busan Asian Film School Producing Program Graduate',
                'Active member of NAPNet (New Asian Producers Network)',
            ),
        ),
        'debutWork'          => array(
            'title' => 'KATHAA’72 (2018)',
            'role'  => 'PRODUCER',
            'desc'  => 'Premiered at Seattle International Film Festival and Durban International Film Festival, launching international festival recognition.',
        ),
        'storytellingThemes' => array(
            'South Asian Authentic Storytelling',
            'International Co-productions',
            'Cultural, Political & Emotional Landscapes',
            'Cross-Border Regional Collaboration',
        ),
        'skillsExpertise'    => array(
            'International Co-productions',
            'Festival Strategy & Market Positioning',
            'South Asian Storytelling',
            'Development & Financing Pathways',
            'Emerging Filmmaker Mentorship',
            'Industry Networking & Collaboration',
        ),
        'education'          => 'Producing Program Graduate — Busan Asian Film School (AFiS) | Produire au Sud (France) | Berlinale Talents 2025',
        'contact'            => array(
            'email'     => 'sushant@resonatingpictures.com',
            'portfolio' => 'www.resonatingpictures.com',
            'location'  => 'Kathmandu, Nepal',
        ),
        'order'              => 5,
    ),
);

foreach ( $people as $pers ) {
    $existing = get_page_by_path( $pers['id'], OBJECT, 'people' );
    $post_data = array(
        'post_title'   => $pers['name'],
        'post_name'    => $pers['id'],
        'post_content' => implode( "\n\n", $pers['paragraphs'] ),
        'post_status'  => 'publish',
        'post_type'    => 'people',
    );
    if ( $existing ) {
        $post_data['ID'] = $existing->ID;
        $post_id = wp_update_post( $post_data );
    } else {
        $post_id = wp_insert_post( $post_data );
    }

    if ( ! is_wp_error( $post_id ) ) {
        update_post_meta( $post_id, 'role', $pers['role'] );
        update_post_meta( $post_id, 'title_role', $pers['titleRole'] );
        update_post_meta( $post_id, 'department', $pers['department'] );
        update_post_meta( $post_id, 'location', $pers['location'] );
        update_post_meta( $post_id, 'experience', $pers['experience'] );
        update_post_meta( $post_id, 'image_url', $pers['image'] );
        update_post_meta( $post_id, 'alt_text', $pers['alt'] );
        update_post_meta( $post_id, 'labels', json_encode( $pers['labels'] ) );
        update_post_meta( $post_id, 'short_bio', $pers['shortBio'] );
        update_post_meta( $post_id, 'paragraphs', json_encode( $pers['paragraphs'] ) );
        update_post_meta( $post_id, 'approach_title', $pers['approachTitle'] );
        update_post_meta( $post_id, 'approach_text', $pers['approachText'] );
        update_post_meta( $post_id, 'current_project', json_encode( $pers['currentProject'] ) );
        update_post_meta( $post_id, 'feature_experience', json_encode( $pers['featureExperience'] ) );
        update_post_meta( $post_id, 'debut_work', json_encode( $pers['debutWork'] ) );
        update_post_meta( $post_id, 'storytelling_themes', json_encode( $pers['storytellingThemes'] ) );
        update_post_meta( $post_id, 'skills_expertise', json_encode( $pers['skillsExpertise'] ) );
        update_post_meta( $post_id, 'education', $pers['education'] );
        update_post_meta( $post_id, 'contact_email', $pers['contact']['email'] ?? '' );
        update_post_meta( $post_id, 'contact_phone', $pers['contact']['phone'] ?? '' );
        update_post_meta( $post_id, 'contact_portfolio', $pers['contact']['portfolio'] ?? '' );
        update_post_meta( $post_id, 'contact_location', $pers['contact']['location'] ?? '' );
        update_post_meta( $post_id, 'display_order', $pers['order'] );
        update_post_meta( $post_id, 'featured', 1 );

        // NEW: Structured profile fields
        update_post_meta( $post_id, 'profile_highlights', json_encode( $pers['profileHighlights'] ?? '' ) );
        update_post_meta( $post_id, 'philosophy', $pers['philosophy'] ?? '' );
        update_post_meta( $post_id, 'filmography', json_encode( $pers['filmography'] ?? '' ) );
        update_post_meta( $post_id, 'festivals', json_encode( $pers['festivals'] ?? '' ) );
        update_post_meta( $post_id, 'breakthrough_work', json_encode( $pers['breakthroughWork'] ?? '' ) );
    }
}
echo "✓ " . count( $people ) . " People seeded\n";

// 6. Seed Services
$services = array(
    array(
        'id'            => 'preproduction',
        'number'        => '01',
        'discipline'    => 'Development & Prep',
        'category'      => 'Development & Directing',
        'title'         => 'Pre-Production & Conception',
        'tagline'       => 'Character-Driven Narratives · Performance Authenticity · Screenplay Treatments',
        'description'   => 'Script development, visual treatment, budgeting, casting curation, and cross-border location scouting across Australia and Nepal.',
        'summary'       => 'Directorial practice centered on character motivation, unspoken subtext, and emotionally complex human relationships rather than surface dialogue.',
        'highlights'    => array( 'Script Treatments', 'Location Scouting', 'Casting & Logistics' ),
        'capabilities'  => array(
            'Actor-Centric Rehearsals & Natural Performance',
            'Original Screenplay Development & Beat Outlines',
            'Script Doctoring & Dramaturgical Pacing Diagnostics',
            'Cross-Cultural & Diaspora Storytelling',
        ),
        'tools'         => array( 'Final Draft', 'Directorial Treatments', 'Scene Breakdowns', 'Rehearsal Frameworks' ),
        'deliveryScope' => 'Narrative Features & Episodic Drama',
        'order'         => 1,
    ),
    array(
        'id'            => 'production',
        'number'        => '02',
        'discipline'    => 'Cinematography & Directing',
        'category'      => 'Cinematography & Optics',
        'title'         => 'Cinematography & Acquisition',
        'tagline'       => 'RED Authorized Partner Workflows · ARRI Systems · High-Altitude Terrains',
        'description'   => 'High-end on-set cinematography, certified ARRI/RED camera execution, naturalistic lighting design, and agile field directing.',
        'summary'       => 'Approaching visual composition and naturalistic lighting as dramatic structure—delivering cinematic immersion in extreme remote environments and urban locations.',
        'highlights'    => array( 'RED & ARRI Packages', 'Atmospheric Lighting', 'Remote Terrains' ),
        'capabilities'  => array(
            'RED V-Raptor, Komodo & ARRI Alexa Mini LF Packages',
            'Naturalistic Atmospheric Lighting Design',
            'High-Altitude Himalayan Mountain Expedition Units',
            'Custom Optical Formats: Anamorphic & Large-Format Spherical',
        ),
        'tools'         => array( 'RED 8K RAW', 'ARRI LF Workflows', 'Cooke / Zeiss Optics', 'High-Altitude Logistics' ),
        'deliveryScope' => 'Theatrical Features & Documentary',
        'order'         => 2,
    ),
    array(
        'id'            => 'post-production',
        'number'        => '03',
        'discipline'    => 'Finishing & Sound',
        'category'      => 'Post-Production',
        'title'         => 'Post-Production & Color Grading',
        'tagline'       => 'DaVinci Resolve Color · Dolby Atmos Mastering · Theatrical DCP Deliverables',
        'description'   => 'Precision narrative editing, calibrated DaVinci Resolve color mastering, VFX compositing, and immersive Dolby Atmos sound design.',
        'summary'       => 'Complete finishing pipeline from calibrated editorial assembly to theatre-ready DCP mastering and multi-channel immersive Dolby Atmos audio.',
        'highlights'    => array( 'DaVinci Resolve HDR', 'Dolby Atmos Audio', 'Theatrical DCP' ),
        'capabilities'  => array(
            'Paced Narrative Montage & Structural Editing',
            'Calibrated DaVinci Resolve HDR Color Grading',
            'Dolby Atmos Multi-Dimensional Spatial Sound Design',
            'Theatrical DCI-Compliant DCP Mastering & Festival Deliverables',
        ),
        'tools'         => array( 'DaVinci Resolve Studio', 'Dolby Atmos', 'DCI DCP Mastering', 'Pro Tools Ultimate' ),
        'deliveryScope' => 'Theatrical DCP, HDR Streaming & Broadcast',
        'order'         => 3,
    ),
    array(
        'id'            => 'virtual-production',
        'number'        => '04',
        'discipline'    => 'Next-Gen Stage',
        'category'      => 'Virtual Production',
        'title'         => 'Virtual Production & ICVFX',
        'tagline'       => 'Unreal Engine 5 Stages · In-Camera Visual Effects · Live LED Volumes',
        'description'   => 'In-camera visual effects (ICVFX) powered by Unreal Engine 5 on real-time LED volume stages in Sydney and international partner volumes.',
        'summary'       => 'Bridging physical cinematography with real-time digital worlds on Sydney and partner LED stages—enabling authentic in-camera lighting, reflections, and limitless locations.',
        'highlights'    => array( 'Unreal Engine 5', 'Real-Time Camera Tracking', 'LED Volume Stages' ),
        'capabilities'  => array(
            'Real-Time In-Camera Visual Effects (ICVFX)',
            'Unreal Engine 5 Dynamic Photoreal Environments',
            'Precision Multi-Camera Live Frustum Tracking',
            'Virtual Scouting & Pre-Visualization Pipelines',
        ),
        'tools'         => array( 'Unreal Engine 5', 'Live Stage Tracking', 'Perforce', 'DMX Lighting Automation' ),
        'deliveryScope' => 'Features, Commercials & High-Concept Shorts',
        'order'         => 4,
    ),
    array(
        'id'            => 'talent-crew',
        'number'        => '05',
        'discipline'    => 'Cross-Border Network',
        'category'      => 'Cross-Border Logistics',
        'title'         => 'International Line Production & Crew',
        'tagline'       => 'Sydney ⇄ Kathmandu · Cross-Continental Film Infrastructure',
        'description'   => 'Connecting global productions with seasoned cinematographers, local fixers, high-altitude expedition crews, and equipment pipelines.',
        'summary'       => 'Turnkey logistical infrastructure bridging Australia and South Asia—securing remote permits, equipment imports, high-altitude support teams, and veteran local crew.',
        'highlights'    => array( 'Sydney & Kathmandu Hubs', 'Local Fixers & Permits', 'Mountain Camera Units' ),
        'capabilities'  => array(
            'Cross-Border Co-Production Structure & Film Tax Incentives',
            'Himalayan Remote Expedition Fixers & Official Permits',
            'Bilingual Production Management (English / Nepali / Hindi)',
            'Certified Mountain Camera Operators & Heavy Equipment Transport',
        ),
        'tools'         => array( 'Cross-Border Permits', 'Carnet Documentation', 'Satellite Comms', 'High-Altitude Safety' ),
        'deliveryScope' => 'International Features & Global Documentaries',
        'order'         => 5,
    ),
    array(
        'id'            => 'marketing-distribution',
        'number'        => '06',
        'discipline'    => 'Global Reach',
        'category'      => 'Commercial & Documentary',
        'title'         => 'Festival Strategy & Distribution',
        'tagline'       => 'Strategic Festival Pathways · Theatrical & Streaming Reach',
        'description'   => 'Strategic festival submission roadmaps, cinematic trailer cut packages, theatrical mastering, and global streaming deliverables.',
        'summary'       => 'Comprehensive release distribution consulting designed to maximize critical visibility, acquisitions, and box office impact across premier international film markets.',
        'highlights'    => array( 'Festival Strategy', 'Cinematic Trailers', 'Worldwide Deliverables' ),
        'capabilities'  => array(
            'Targeted Tier-One Festival Submission Strategies',
            'High-Impact Cinematic Trailer and Teaser Packages',
            'International Sales Agent and Distributor Deliverables',
            'Multi-Platform Campaign Localization',
        ),
        'tools'         => array( 'Festival Circuit Roadmaps', 'DCI DCP Packages', 'Press EPK Kits' ),
        'deliveryScope' => 'Theatrical Features, Shorts & Streaming Anthems',
        'order'         => 6,
    ),
);

foreach ( $services as $srv ) {
    $existing = get_page_by_path( $srv['id'], OBJECT, 'services' );
    $post_data = array(
        'post_title'   => $srv['title'],
        'post_name'    => $srv['id'],
        'post_content' => $srv['description'],
        'post_status'  => 'publish',
        'post_type'    => 'services',
    );
    if ( $existing ) {
        $post_data['ID'] = $existing->ID;
        $post_id = wp_update_post( $post_data );
    } else {
        $post_id = wp_insert_post( $post_data );
    }

    if ( ! is_wp_error( $post_id ) ) {
        update_post_meta( $post_id, 'number', $srv['number'] );
        update_post_meta( $post_id, 'discipline', $srv['discipline'] );
        update_post_meta( $post_id, 'category', $srv['category'] );
        update_post_meta( $post_id, 'tagline', $srv['tagline'] );
        update_post_meta( $post_id, 'summary', $srv['summary'] );
        update_post_meta( $post_id, 'highlights', json_encode( $srv['highlights'] ) );
        update_post_meta( $post_id, 'capabilities', json_encode( $srv['capabilities'] ) );
        update_post_meta( $post_id, 'tools', json_encode( $srv['tools'] ) );
        update_post_meta( $post_id, 'delivery_scope', $srv['deliveryScope'] );
        update_post_meta( $post_id, 'display_order', $srv['order'] );
        update_post_meta( $post_id, 'active', 1 );
    }
}
echo "✓ " . count( $services ) . " Services seeded\n";

// 7. Seed Blog Posts (Native Post Type)
$blog_posts = array(
    array(
        'id'         => 'cinematography-jumla',
        'title'      => 'Cinematography in Harsh Terrain: Filming Prakash in Jumla',
        'category'   => 'Behind The Lens',
        'date'       => '2026-08-15 10:00:00',
        'readTime'   => '6 min read',
        'author'     => 'Gyanendra Shrestha',
        'authorRole' => 'Director of Photography',
        'excerpt'    => 'Navigating sub-zero temperatures, battery depletion at 3,000+ meters, and high-altitude logistics to capture neorealist Himalayan imagery using compact cinema rigs.',
        'image'      => '/images/prakash-real.webp',
        'featured'   => true,
        'tags'       => array( 'High-Altitude', 'ARRI Alexa', 'Nepal Himalayas', 'Natural Light' ),
        'specs'      => array(
            'camera'   => 'ARRI Alexa Mini LF',
            'lenses'   => 'ARRI Signature Primes & Custom Anamorphics',
            'location' => 'Jumla, Karnali Region (2,500m – 3,800m)',
            'weather'  => '-12°C to 5°C with rapid atmospheric shifts',
        ),
        'pullQuote'  => 'In the Himalayas, you don’t control nature. You adapt your optics to its ruthlessness, finding visual truth where comfort ends.',
        'takeaways'  => array(
            'Pre-heat lithium batteries in thermal cases before stepping onto freezing mountain sets.',
            'Use high-quality IRND filters to counteract intense alpine UV exposure without color shifts.',
            'Lean into negative fill rather than heavy artificial lighting packages when climbing steep terrains.',
            'Preserve natural skin tones amidst snow bounce by monitoring false color exposure meticulously.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. Power Management in Freezing Sub-Zero Air',
                'body'    => 'Standard V-Mount lithium-ion batteries lose up to 40% of their operational discharge capacity in sub-zero alpine conditions. We built insulated thermal heat-wrap pouches with chemically activated hand warmers tucked directly against the cells. Every battery was rotated through heated pelican cases kept near our wood-stove basecamp before being taken out into the snow.',
            ),
            array(
                'heading' => '2. The Texture of Natural Himalayan Light',
                'body'    => 'At high altitude, ultraviolet radiation is substantially higher, which can produce harsh blue color casts on digital sensors if not carefully corrected with optical IRND filters. Rather than overpowering the harsh sun with artificial lighting, we leaned into negative fill using large lightweight ultra-bounce frames, letting the stark mountain landscape shape natural contrast on the actors\' faces.',
            ),
            array(
                'heading' => '3. Minimalist Rigging for Steep Mountain Ridges',
                'body'    => 'When hauling gear up steep ridges where even mountain mules struggle, heavy dollies and complex jib cranes are out of the question. We stripped our ARRI Alexa Mini LF package down to a handheld cage configuration, relying on disciplined body mechanics, carbon-fiber Easyrigs, and ultra-lightweight primes.',
            ),
        ),
    ),
    array(
        'id'         => 'virtual-production-future',
        'title'      => 'The Rise of Virtual Production: In-Camera VFX Workflows',
        'category'   => 'Tech & Craft',
        'date'       => '2026-07-20 10:00:00',
        'readTime'   => '7 min read',
        'author'     => 'Bikash Dhakal',
        'authorRole' => 'Virtual Production Lead',
        'excerpt'    => 'How real-time LED volumes, synchronized genlock, and Unreal Engine 5 are transforming commercial and narrative storytelling at Multimatte Sydney.',
        'image'      => '/images/multimatte-real.webp',
        'featured'   => false,
        'tags'       => array( 'Unreal Engine 5', 'ICVFX', 'LED Volume', 'Sydney Stage' ),
        'specs'      => array(
            'engine'   => 'Unreal Engine 5.4',
            'tracking' => 'OptiTrack Optical & Mo-Sys StarTracker',
            'stage'    => '270° Curved LED Volume (Multimatte Sydney)',
            'display'  => 'Roe Visual Black Pearl 2.8mm',
        ),
        'pullQuote'  => 'Virtual production isn’t about replacing physical locations—it’s about giving directors absolute creative control over light, time of day, and impossible worlds.',
        'takeaways'  => array(
            'Lockstep genlock between camera sensors and LED processors is non-negotiable for zero banding.',
            'Real-time parallax empowers actors to react to authentic visual cues rather than green tape markers.',
            'LED volume lighting eliminates post-production chroma fringing and color spill on reflective surfaces.',
            'Pre-visualization in Unreal Engine drastically shortens shoot days and avoids costly on-set delays.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. The Magic of Realistic In-Camera Parallax',
                'body'    => 'When the camera moves in the physical studio, low-latency tracking systems transmit 6-DOF (degrees of freedom) position data into Unreal Engine at 120 FPS. The engine updates the frustum on the LED wall instantly, delivering natural parallax where foreground objects and background digital geometry shift with optical fidelity.',
            ),
            array(
                'heading' => '2. Solving the Genlock & Shutter Angle Puzzle',
                'body'    => 'Without frame-accurate genlock between camera sensor readouts, LED processor refresh cycles, and Unreal Engine render threads, tearing and banding artifacts are inevitable. We synchronize all hardware to a central tri-level sync generator, ensuring 24.000 FPS lockstep across camera sensors and display walls.',
            ),
            array(
                'heading' => '3. Interactive Lighting That Green Screen Never Had',
                'body'    => 'The greatest triumph of LED volumes is environmental lighting. If a scene takes place in a neon-lit Tokyo street or during a sunset over the Annapurna range, the LED walls cast physically accurate colored light directly onto actors’ skin, wardrobe, and reflective props—eliminating green spill.',
            ),
        ),
    ),
    array(
        'id'         => 'medical-documentary-ethics',
        'title'      => 'Directing Heart in a Box: Emotion in Clinical Spaces',
        'category'   => 'Directing Craft',
        'date'       => '2026-06-10 10:00:00',
        'readTime'   => '5 min read',
        'author'     => 'Dinesh Shrestha',
        'authorRole' => 'Director & Producer',
        'excerpt'    => 'Balancing clinical sterile precision with profound human drama while documenting pioneering heart transplantation surgeries at St Vincent’s Hospital.',
        'image'      => '/images/heart-in-a-box-real.webp',
        'featured'   => false,
        'tags'       => array( 'Cinema Verité', 'Documentary', 'Medical Ethics', 'Surgery Directing' ),
        'specs'      => array(
            'camera'    => 'Sony FX9 & FX6 Cinema Line',
            'audio'     => 'Sanitized Wireless Lectrosonics Packs',
            'location'  => 'St Vincent’s Hospital Sydney Operating Theatres',
            'clearance' => 'Full Clinical Sterile Certification',
        ),
        'pullQuote'  => 'True documentary cinema in clinical rooms is born not from technical spectacle, but from absolute humility and quiet reverence for human life.',
        'takeaways'  => array(
            'Adhere strictly to medical sterile boundaries using specialized hospital-grade drape bags.',
            'Use fast telephoto primes (50mm–85mm) to capture surgical intimacy without entering sterile zones.',
            'Operate with zero noise and non-verbal team coordination to respect surgical concentration.',
            'Frame donor and recipient stories with immense dignity, avoiding sensationalized melodrama.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. The Sterile Field as a Creative Boundary',
                'body'    => 'Every piece of equipment brought within two meters of the operating table must undergo strict sterilization protocols. We utilized sterile surgical drapes over compact camera bodies, locked down focal lengths beforehand, and eliminated cable runs completely using encrypted wireless video transmitters.',
            ),
            array(
                'heading' => '2. Quiet Observation vs Invasive Spectacle',
                'body'    => 'Surgeons and cardiac nurses operate under extreme cognitive load. A documentary director cannot shout “action” or request a second take when a donor organ arrives on ice. We adopted pure cinema verité techniques: non-verbal eye cues with our camera operator and relying on fast 50mm and 85mm prime lenses to maintain physical distance.',
            ),
            array(
                'heading' => '3. The Psychological Weight of the Narrative',
                'body'    => 'The story of heart transplantation is intrinsically dualistic: one family’s sudden grief is inextricably tied to another’s miracle of survival. Treating both sides with dignity without emotional exploitation is the paramount directorial duty.',
            ),
        ),
    ),
    array(
        'id'         => 'anamorphic-vs-spherical',
        'title'      => 'Optical Character: Anamorphic vs Spherical for Himalayan Drama',
        'category'   => 'Tech & Craft',
        'date'       => '2026-05-18 10:00:00',
        'readTime'   => '8 min read',
        'author'     => 'Gyanendra Shrestha',
        'authorRole' => 'Director of Photography',
        'excerpt'    => 'Why vintage glass coatings, oval bokeh, and controlled horizontal flares elevate emotional tension in remote mountain environments.',
        'image'      => '/images/bts-jumla.webp',
        'featured'   => false,
        'tags'       => array( 'Lenses', 'Anamorphic', 'Optical Distortion', 'Film Emulation' ),
        'specs'      => array(
            'lenses'     => 'Kowa Evolution 2X & Cooke Panchro/i Classic',
            'mount'      => 'PL Mount Cinema Standards',
            'sensors'    => 'Open Gate 4:3 & Large Format 3:2',
            'filtration' => 'Schneider Hollywood Black Magic 1/8',
        ),
        'pullQuote'  => 'Lenses should never be mathematically clean. The best glass has scars, warmth, and organic soul that mirrors human imperfection.',
        'takeaways'  => array(
            'Anamorphic 2X squeeze provides expansive peripheral context without sacrificing intimate portraiture.',
            'Vintage optical coatings introduce organic warmth that softens harsh digital sensor readouts.',
            'Use subtle front matte-box flagging to tame extreme mountain flare without killing anamorphic character.',
            'Test lens sets thoroughly in open-gate shooting modes to inspect edge distortion before field deployment.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. The 2X Squeeze and Cinematic Aspect Ratio',
                'body'    => 'Anamorphic lenses compress a 2.39:1 widescreen field of view onto a 4:3 sensor area. This optical compression yields a shallow depth of field along the vertical axis while capturing wide horizontal vistas—allowing intimate close-ups of actors while keeping the imposing mountain valley present in the background.',
            ),
            array(
                'heading' => '2. Embracing Optical Imperfections',
                'body'    => 'Modern cinema lenses often strive for clinical edge-to-edge sharpness. However, in neorealist storytelling, subtle barrel distortion, gentle corner falloff (vignetting), and painterly oval bokeh pull the viewer’s eye directly toward the emotional center of the frame.',
            ),
            array(
                'heading' => '3. Flares and Himalayan Sunlight',
                'body'    => 'Himalayan sun angles are fierce. Anamorphic elements introduce horizontal streak flares when bright sunbeams glance off snowy ridges. By controlling flag positions and using 1/8 black diffusion, we converted harsh glare into poetic visual texture.',
            ),
        ),
    ),
    array(
        'id'         => 'cross-border-coproduction',
        'title'      => 'Australia–Nepal Co-Productions: Navigating Treaties & Terrains',
        'category'   => 'Industry & Logistics',
        'date'       => '2026-04-12 10:00:00',
        'readTime'   => '6 min read',
        'author'     => 'Bibek Karki',
        'authorRole' => 'Executive Producer',
        'excerpt'    => 'A strategic breakdown of international film permits, currency regulations, remote fixer networks, and tier-one festival distribution pipelines.',
        'image'      => '/images/bts-virtual-stage.webp',
        'featured'   => false,
        'tags'       => array( 'Co-Production', 'Film Permits', 'Distribution', 'Festival Strategy' ),
        'specs'      => array(
            'corridors'  => 'Sydney (NSW) ⇄ Kathmandu (Bagmati)',
            'treaties'   => 'Bilateral Cultural & Film Incentive Frameworks',
            'festivals'  => 'Cannes, Berlin, Venice, Busan, Sydney Film Festival',
            'compliance' => 'Ministry of Information & National Parks Clearance',
        ),
        'pullQuote'  => 'A successful international co-production is 30% creative vision and 70% rigorous cross-border logistics and mutual cultural respect.',
        'takeaways'  => array(
            'Engage certified local line producers early to navigate multi-tier national park filming permits.',
            'Structure transparent multi-currency accounting to safeguard international investor capital.',
            'Pair Australian technical supervision with seasoned Sherpa and mountain logistics coordinators.',
            'Target tier-one festival submission windows during early offline editorial assembly.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. Clearing Remote Mountain Permits',
                'body'    => 'Shooting in Nepal’s restricted national park zones—such as upper Mustang, Dolpo, or Solukhumbu—involves multiple government clearances, including the Ministry of Information and Communications, local municipal councils, and conservation authorities. Securing permits weeks in advance through bonded local fixers is paramount.',
            ),
            array(
                'heading' => '2. Currency Regulations and Financial Structuring',
                'body'    => 'Co-production financing must navigate foreign exchange regulations between the Australian Dollar (AUD) and Nepalese Rupee (NPR). Establishing escrow accounts and partnering with vetted local production entities ensures transparent crew payments and compliance with international tax incentives.',
            ),
            array(
                'heading' => '3. Tier-One Film Festival Pathways',
                'body'    => 'International co-productions that successfully weave diaspora and indigenous narratives carry tremendous resonance with festival programmers at Cannes, Berlinale, Venice, and Busan. Early rough-cut screenings with international sales agents must be planned into post-production schedules.',
            ),
        ),
    ),
    array(
        'id'         => 'soundstage-commercial-workflows',
        'title'      => 'High-Speed Commercial Direction: From Wireless Village to Final Cut',
        'category'   => 'Directing Craft',
        'date'       => '2026-03-05 10:00:00',
        'readTime'   => '5 min read',
        'author'     => 'Dinesh Shrestha',
        'authorRole' => 'Commercial Director',
        'excerpt'    => 'Managing agency client expectations, multicam live monitoring, and lighting setups during 12-hour high-turnaround studio soundstage days.',
        'image'      => '/images/bts-commercial.webp',
        'featured'   => false,
        'tags'       => array( 'Commercials', 'Soundstage', 'Agency Workflows', 'Lighting Rigs' ),
        'specs'      => array(
            'stage'        => 'Stage 4 Soundstage, Sydney',
            'cameras'      => 'Dual RED V-Raptor 8K VV Packages',
            'videoVillage' => 'Wireless Teradek 4K HDR Zero-Delay',
            'clientFeed'   => 'Encrypted Remote Live Streaming to Agency Executives',
        ),
        'pullQuote'  => 'Commercial directing is about making split-second decisions with absolute clarity so that every frame radiates prestige and intention.',
        'takeaways'  => array(
            'Separate Director and Client video village monitors to maintain focused on-set communication.',
            'Pre-program overhead studio lights with DMX digital consoles for five-minute setup changes.',
            'Translate corporate agency briefs into clear, active emotional intentions for on-camera talent.',
            'Record synchronized scratch audio and metadata markers to accelerate post-production turnarounds.',
        ),
        'sections'   => array(
            array(
                'heading' => '1. The Wireless Video Village Architecture',
                'body'    => 'A clean video village keeps the set calm. We route zero-delay 4K wireless feeds to three distinct monitoring pods: the Director/DOP monitor for lighting and blocking, the Agency monitor calibrated with precise color LUTs, and an encrypted remote web feed for overseas brand stakeholders.',
            ),
            array(
                'heading' => '2. Directing Actors Under Tight Clocks',
                'body'    => 'Commercials demand rapid trust. Rather than overwhelming talent with corporate brief directives, we translate brand messaging into visceral human objectives. Doing two rapid exploratory takes before locking into script specifics unlocks unexpected authenticity.',
            ),
            array(
                'heading' => '3. Rapid Lighting Turnarounds with DMX Lighting Rigs',
                'body'    => 'Re-lighting a set between wide master shots and punchy product macros can consume hours. By pre-rigging motorized overhead softboxes connected to iPad DMX lighting consoles, our gaffer recalls pre-programmed lighting presets in minutes.',
            ),
        ),
    ),
);

foreach ( $blog_posts as $b ) {
    $existing = get_page_by_path( $b['id'], OBJECT, 'post' );

    // Build full article content from structured fields
    $content_html = '';

    // Add pull quote if present
    if ( ! empty( $b['pullQuote'] ) ) {
        $content_html .= '<blockquote class="wp-block-quote"><p>' . esc_html( $b['pullQuote'] ) . '</p></blockquote>';
    }

    // Add sections if present
    if ( ! empty( $b['sections'] ) && is_array( $b['sections'] ) ) {
        foreach ( $b['sections'] as $section ) {
            $heading = isset( $section['heading'] ) ? esc_html( $section['heading'] ) : '';
            $body    = isset( $section['body'] ) ? esc_html( $section['body'] ) : '';
            if ( $heading ) {
                $content_html .= '<h2>' . $heading . '</h2>';
            }
            if ( $body ) {
                $content_html .= '<p>' . $body . '</p>';
            }
        }
    }

    // Add specs as a structured list if present
    if ( ! empty( $b['specs'] ) && is_array( $b['specs'] ) ) {
        $content_html .= '<h2>Production Archive & Gear Slate</h2>';
        $content_html .= '<ul>';
        foreach ( $b['specs'] as $key => $val ) {
            $content_html .= '<li><strong>' . esc_html( ucfirst( $key ) ) . ':</strong> ' . esc_html( $val ) . '</li>';
        }
        $content_html .= '</ul>';
    }

    // Add takeaways if present
    if ( ! empty( $b['takeaways'] ) && is_array( $b['takeaways'] ) ) {
        $content_html .= '<h2>Key Production Findings & Field Lessons</h2>';
        $content_html .= '<ul>';
        foreach ( $b['takeaways'] as $takeaway ) {
            $content_html .= '<li>' . esc_html( $takeaway ) . '</li>';
        }
        $content_html .= '</ul>';
    }

    // Use the built content if available, otherwise fall back to excerpt
    $post_content = $content_html ?: $b['excerpt'];

    $post_data = array(
        'post_title'   => $b['title'],
        'post_name'    => $b['id'],
        'post_content' => $post_content,
        'post_excerpt' => $b['excerpt'],
        'post_date'    => $b['date'],
        'post_status'  => 'publish',
        'post_type'    => 'post',
    );
    if ( $existing ) {
        $post_data['ID'] = $existing->ID;
        $post_id = wp_update_post( $post_data );
    } else {
        $post_id = wp_insert_post( $post_data );
    }

    if ( ! is_wp_error( $post_id ) ) {
        update_post_meta( $post_id, 'read_time', $b['readTime'] );
        update_post_meta( $post_id, 'author_name', $b['author'] );
        update_post_meta( $post_id, 'author_role', $b['authorRole'] );
        update_post_meta( $post_id, 'image_url', $b['image'] );
        update_post_meta( $post_id, 'featured', $b['featured'] ? 1 : 0 );

        wp_set_post_tags( $post_id, $b['tags'], false );

        // Category
        $cat_id = wp_create_category( $b['category'] );
        if ( $cat_id ) {
            wp_set_post_categories( $post_id, array( $cat_id ) );
        }
    }
}
echo "✓ " . count( $blog_posts ) . " Blog articles seeded\n";

echo "All Gyan CineArt data seeded successfully!\n";
