<?php
/**
 * Custom Fields & ACF Free Field Groups Registration for Gyan CineArt
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register core post meta keys with REST API support
 */
function gyan_register_post_meta() {
    // Projects Meta
    $project_meta = array(
        'project_number'       => 'string',
        'role'                 => 'string',
        'category_label'       => 'string',
        'tag'                  => 'string',
        'director'             => 'string',
        'producer'             => 'string',
        'location'             => 'string',
        'year'                 => 'string',
        'runtime'              => 'string',
        'camera_optics'        => 'string',
        'trailer_youtube_url'  => 'string',
        'trailer_url'          => 'string',
        '_gyan_trailer_external_url' => 'string',
        '_gyan_trailer_video_id'     => 'integer',
        'impact'               => 'string',
        'highlights'           => 'string', // JSON or newline separated
        'tools'                => 'string', // JSON or comma separated
        'bts_gallery'          => 'string', // JSON array of {src, caption}
        '_gyan_bts_gallery_data' => 'string',
        '_gyan_bts_gallery_ids'  => 'string',
        'image_position'       => 'string',
        'alt_text'             => 'string',
        'featured'             => 'boolean',
        'display_order'        => 'integer',
        'status'               => 'string',
    );

    foreach ( $project_meta as $key => $type ) {
        register_post_meta( 'projects', $key, array(
            'show_in_rest'  => true,
            'single'        => true,
            'type'          => $type,
            'auth_callback' => function() {
                return current_user_can( 'edit_posts' );
            }
        ) );
    }

    // People Meta
    $people_meta = array(
        'role'                 => 'string',
        'title_role'           => 'string',
        'department'           => 'string',
        'location'             => 'string',
        'experience'           => 'string',
        'labels'               => 'string', // JSON or comma separated
        'short_bio'            => 'string',
        'paragraphs'           => 'string', // JSON or double newline separated
        'approach_title'       => 'string',
        'approach_text'        => 'string',
        'current_project'      => 'string', // JSON object {title, role, status, desc}
        'feature_experience'   => 'string', // JSON object {title, role, desc, awards}
        'debut_work'           => 'string', // JSON object {title, role, desc}
        'storytelling_themes'  => 'string', // JSON or comma separated
        'skills_expertise'     => 'string', // JSON or comma separated
        'education'            => 'string',
        'contact_email'        => 'string',
        'contact_phone'        => 'string',
        'contact_portfolio'    => 'string',
        'contact_location'     => 'string',
        'display_order'        => 'integer',
        'featured'             => 'boolean',
    );

    foreach ( $people_meta as $key => $type ) {
        register_post_meta( 'people', $key, array(
            'show_in_rest'  => true,
            'single'        => true,
            'type'          => $type,
            'auth_callback' => function() {
                return current_user_can( 'edit_posts' );
            }
        ) );
    }

    // Services Meta
    $service_meta = array(
        'number'               => 'string',
        'discipline'           => 'string',
        'category'             => 'string',
        'tagline'              => 'string',
        'summary'              => 'string',
        'highlights'           => 'string', // JSON or newline separated
        'capabilities'         => 'string', // JSON or newline separated
        'tools'                => 'string', // JSON or comma separated
        'delivery_scope'       => 'string',
        'display_order'        => 'integer',
        'active'               => 'boolean',
    );

    foreach ( $service_meta as $key => $type ) {
        register_post_meta( 'services', $key, array(
            'show_in_rest'  => true,
            'single'        => true,
            'type'          => $type,
            'auth_callback' => function() {
                return current_user_can( 'edit_posts' );
            }
        ) );
    }

    // Native Posts (Blog) Meta
    $blog_meta = array(
        'read_time'            => 'string',
        'author_name'          => 'string',
        'author_role'          => 'string',
        'featured'             => 'boolean',
        'specs'                => 'string', // JSON object of tech specs
        'pull_quote'           => 'string',
        'takeaways'            => 'string', // JSON or newline separated
        'sections'             => 'string', // JSON array of {heading, body}
    );

    foreach ( $blog_meta as $key => $type ) {
        register_post_meta( 'post', $key, array(
            'show_in_rest'  => true,
            'single'        => true,
            'type'          => $type,
            'auth_callback' => function() {
                return current_user_can( 'edit_posts' );
            }
        ) );
    }
}
add_action( 'init', 'gyan_register_post_meta' );

/**
 * Register ACF Free Local Field Groups (if ACF is active)
 */
function gyan_register_acf_field_groups() {
    if ( ! function_exists( 'acf_add_local_field_group' ) ) {
        return;
    }

    // 1. Project Details Field Group
    acf_add_local_field_group( array(
        'key' => 'group_gyan_project_details',
        'title' => 'Project Case Study Details',
        'fields' => array(
            array(
                'key' => 'field_proj_number',
                'label' => 'Project Index Number',
                'name' => 'project_number',
                'type' => 'text',
                'instructions' => 'e.g. 01, 02, 03',
                'default_value' => '01',
            ),
            array(
                'key' => 'field_proj_role',
                'label' => 'Production Role',
                'name' => 'role',
                'type' => 'text',
                'instructions' => 'e.g. Associate Director & Production Coordination',
            ),
            array(
                'key' => 'field_proj_category_label',
                'label' => 'Display Category',
                'name' => 'category_label',
                'type' => 'text',
                'instructions' => 'e.g. Feature Film · Social Drama',
            ),
            array(
                'key' => 'field_proj_tag',
                'label' => 'Badge Tag',
                'name' => 'tag',
                'type' => 'text',
                'instructions' => 'e.g. Feature Film, Documentary, Virtual Production',
            ),
            array(
                'key' => 'field_proj_director',
                'label' => 'Director',
                'name' => 'director',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_producer',
                'label' => 'Producer',
                'name' => 'producer',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_location',
                'label' => 'Filming Location',
                'name' => 'location',
                'type' => 'text',
                'instructions' => 'e.g. Jumla, Karnali Region, Nepal',
            ),
            array(
                'key' => 'field_proj_year',
                'label' => 'Release Year / Timeline',
                'name' => 'year',
                'type' => 'text',
                'instructions' => 'e.g. 2022, 2023–Present, In Development',
            ),
            array(
                'key' => 'field_proj_runtime',
                'label' => 'Runtime / Format',
                'name' => 'runtime',
                'type' => 'text',
                'instructions' => 'e.g. 135 Mins, 48 Mins',
            ),
            array(
                'key' => 'field_proj_camera',
                'label' => 'Camera & Optics',
                'name' => 'camera_optics',
                'type' => 'text',
                'instructions' => 'e.g. ARRI Alexa Mini LF · Ultra Primes',
            ),
            array(
                'key' => 'field_proj_trailer',
                'label' => 'Trailer YouTube / Vimeo URL',
                'name' => 'trailer_youtube_url',
                'type' => 'url',
            ),
            array(
                'key' => 'field_proj_impact',
                'label' => 'Critical Impact / Awards Statement',
                'name' => 'impact',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_proj_highlights',
                'label' => 'Key Highlights (One per line)',
                'name' => 'highlights',
                'type' => 'textarea',
                'rows' => 4,
            ),
            array(
                'key' => 'field_proj_tools',
                'label' => 'Tools & Tech (Comma separated)',
                'name' => 'tools',
                'type' => 'text',
                'instructions' => 'e.g. ARRI Alexa Mini LF, Ultra Primes, High-Altitude Rigging',
            ),
            array(
                'key' => 'field_proj_featured',
                'label' => 'Featured on Homepage?',
                'name' => 'featured',
                'type' => 'true_false',
                'default_value' => 1,
            ),
            array(
                'key' => 'field_proj_order',
                'label' => 'Display Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 1,
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'projects',
                ),
            ),
        ),
    ) );

    // 2. People Profile Field Group
    acf_add_local_field_group( array(
        'key' => 'group_gyan_people_details',
        'title' => 'Filmmaker Profile Details',
        'fields' => array(
            array(
                'key' => 'field_person_role',
                'label' => 'Primary Role / Title',
                'name' => 'role',
                'type' => 'text',
                'instructions' => 'e.g. Writer • Director • Filmmaker',
            ),
            array(
                'key' => 'field_person_dept',
                'label' => 'Department',
                'name' => 'department',
                'type' => 'text',
                'instructions' => 'e.g. Direction & Screenwriting, Executive Production',
            ),
            array(
                'key' => 'field_person_loc',
                'label' => 'Base Location',
                'name' => 'location',
                'type' => 'text',
                'instructions' => 'e.g. Sydney, NSW, Australia',
            ),
            array(
                'key' => 'field_person_exp',
                'label' => 'Experience',
                'name' => 'experience',
                'type' => 'text',
                'instructions' => 'e.g. 10+ Years Experience',
            ),
            array(
                'key' => 'field_person_labels',
                'label' => 'Badge Labels (Comma separated)',
                'name' => 'labels',
                'type' => 'text',
                'instructions' => 'e.g. WRITER, DIRECTOR, FILMMAKER, SYDNEY & KATHMANDU',
            ),
            array(
                'key' => 'field_person_approach_title',
                'label' => 'Creative Approach Heading',
                'name' => 'approach_title',
                'type' => 'text',
                'default_value' => "DIRECTOR'S APPROACH",
            ),
            array(
                'key' => 'field_person_approach_text',
                'label' => 'Creative Approach Statement',
                'name' => 'approach_text',
                'type' => 'textarea',
                'rows' => 4,
            ),
            array(
                'key' => 'field_person_themes',
                'label' => 'Storytelling Themes (Comma separated or one per line)',
                'name' => 'storytelling_themes',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_person_skills',
                'label' => 'Skills & Expertise (Comma separated or one per line)',
                'name' => 'skills_expertise',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_person_education',
                'label' => 'Education & Affiliations',
                'name' => 'education',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_email',
                'label' => 'Direct Email',
                'name' => 'contact_email',
                'type' => 'email',
            ),
            array(
                'key' => 'field_person_phone',
                'label' => 'Direct Phone',
                'name' => 'contact_phone',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_portfolio',
                'label' => 'Personal Portfolio / Website',
                'name' => 'contact_portfolio',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_order',
                'label' => 'Display Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 1,
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'people',
                ),
            ),
        ),
    ) );

    // 3. Services Field Group
    acf_add_local_field_group( array(
        'key' => 'group_gyan_service_details',
        'title' => 'Service Offering Details',
        'fields' => array(
            array(
                'key' => 'field_srv_number',
                'label' => 'Service Number',
                'name' => 'number',
                'type' => 'text',
                'instructions' => 'e.g. 01, 02, 03',
            ),
            array(
                'key' => 'field_srv_discipline',
                'label' => 'Discipline / Category',
                'name' => 'discipline',
                'type' => 'text',
                'instructions' => 'e.g. Development & Prep, Cinematography & Directing',
            ),
            array(
                'key' => 'field_srv_tagline',
                'label' => 'Tagline / Focus',
                'name' => 'tagline',
                'type' => 'text',
            ),
            array(
                'key' => 'field_srv_highlights',
                'label' => 'Highlights / Capabilities (One per line)',
                'name' => 'highlights',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_srv_tools',
                'label' => 'Tools & Packages (Comma separated)',
                'name' => 'tools',
                'type' => 'text',
            ),
            array(
                'key' => 'field_srv_delivery',
                'label' => 'Delivery Scope',
                'name' => 'delivery_scope',
                'type' => 'text',
            ),
            array(
                'key' => 'field_srv_order',
                'label' => 'Display Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 1,
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'services',
                ),
            ),
        ),
    ) );
}
add_action( 'acf/init', 'gyan_register_acf_field_groups' );
