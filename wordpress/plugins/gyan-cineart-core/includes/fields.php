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
        'production_date'      => 'string',
        'client_brand'         => 'string',
        'seo_title'            => 'string',
        'seo_description'      => 'string',
        'trailer_youtube_url'  => 'string',
        'trailer_url'          => 'string',
        '_gyan_trailer_external_url' => 'string',
        '_gyan_trailer_video_id'     => 'integer',
        'impact'               => 'string',
        'highlights'           => 'string', // JSON or newline separated
        'tools'                => 'string', // JSON or comma separated
        'short_description'    => 'string',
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
        // New structured profile fields
        'profile_highlights'   => 'string', // JSON array of highlight strings
        'philosophy'           => 'string', // Philosophy / mission statement
        'filmography'          => 'string', // JSON array of filmography entries
        'festivals'            => 'string', // JSON array of festival/honor entries
        'breakthrough_work'    => 'string', // JSON array of breakthrough entries
        'alt_text'             => 'string',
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
        'alt_text'             => 'string',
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
        'sections'             => 'string', // Legacy compatibility; new posts use the editor
        'alt_text'             => 'string',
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
        'title' => 'Project Details',
        'fields' => array(
            array(
                'key' => 'field_proj_number',
                'label' => 'Number',
                'name' => 'project_number',
                'type' => 'text',
                'default_value' => '01',
            ),
            array(
                'key' => 'field_proj_role',
                'label' => 'Role',
                'name' => 'role',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_category_label',
                'label' => 'Category',
                'name' => 'category_label',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_tag',
                'label' => 'Tag',
                'name' => 'tag',
                'type' => 'text',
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
                'label' => 'Location',
                'name' => 'location',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_year',
                'label' => 'Year / Timeline',
                'name' => 'year',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_runtime',
                'label' => 'Runtime / Format',
                'name' => 'runtime',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_camera',
                'label' => 'Camera & Optics',
                'name' => 'camera_optics',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_production_date',
                'label' => 'Production Date',
                'name' => 'production_date',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_client',
                'label' => 'Client / Brand',
                'name' => 'client_brand',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_status',
                'label' => 'Project Status',
                'name' => 'status',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_tab_content',
                'label' => 'Content & Media',
                'type' => 'tab',
                'placement' => 'top',
            ),
            array(
                'key' => 'field_proj_seo_title',
                'label' => 'SEO Title',
                'name' => 'seo_title',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_seo_description',
                'label' => 'SEO Description',
                'name' => 'seo_description',
                'type' => 'textarea',
                'rows' => 2,
            ),
            array(
                'key' => 'field_proj_trailer',
                'label' => 'Trailer YouTube / Vimeo URL',
                'name' => 'trailer_youtube_url',
                'type' => 'url',
            ),
            array(
                'key' => 'field_proj_short_description',
                'label' => 'Short Description',
                'name' => 'short_description',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_proj_impact',
                'label' => 'Impact / Awards',
                'name' => 'impact',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_proj_highlights',
                'label' => 'Highlights',
                'name' => 'highlights',
                'type' => 'textarea',
                'rows' => 4,
            ),
            array(
                'key' => 'field_proj_tools',
                'label' => 'Tools & Tech',
                'name' => 'tools',
                'type' => 'text',
            ),
            array(
                'key' => 'field_proj_tab_display',
                'label' => 'Display',
                'type' => 'tab',
                'placement' => 'top',
            ),
            array(
                'key' => 'field_proj_featured',
                'label' => 'Featured',
                'name' => 'featured',
                'type' => 'true_false',
                'default_value' => 1,
            ),
            array(
                'key' => 'field_proj_order',
                'label' => 'Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 999,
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
        'title' => 'Person Details',
        'fields' => array(
            array(
                'key' => 'field_person_role',
                'label' => 'Role',
                'name' => 'role',
                'type' => 'text',
                 'placeholder' => 'Writer • Director • Filmmaker',
            ),
            array(
                'key' => 'field_person_title_role',
                'label' => 'Display Role',
                'name' => 'title_role',
                'type' => 'text',
                 'placeholder' => 'Optional display title',
            ),
            array(
                'key' => 'field_person_dept',
                'label' => 'Department',
                'name' => 'department',
                'type' => 'text',
                 'placeholder' => 'Direction & Screenwriting',
            ),
            array(
                'key' => 'field_person_loc',
                'label' => 'Location',
                'name' => 'location',
                'type' => 'text',
                 'placeholder' => 'Sydney, NSW, Australia',
            ),
            array(
                'key' => 'field_person_exp',
                'label' => 'Experience',
                'name' => 'experience',
                'type' => 'text',
                 'placeholder' => '10+ Years Experience',
            ),
            array(
                'key' => 'field_person_labels',
                'label' => 'Labels',
                'name' => 'labels',
                'type' => 'text',
                 'placeholder' => 'Writer, Director, Filmmaker',
            ),
            array(
                'key' => 'field_person_short_bio',
                'label' => 'Short Bio',
                'name' => 'short_bio',
                'type' => 'textarea',
                'rows' => 2,
                
            ),
            array(
                'key' => 'field_person_alt_text',
                'label' => 'Photo Alt Text',
                'name' => 'alt_text',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_tab_profile',
                'label' => 'Biography',
                'type' => 'tab',
                'placement' => 'top',
            ),
            array(
                'key' => 'field_person_paragraphs',
                'label' => 'Biography',
                'name' => 'paragraphs',
                'type' => 'textarea',
                'rows' => 6,
                'placeholder' => 'Separate paragraphs with a blank line',
            ),
            array(
                'key' => 'field_person_approach_title',
                'label' => 'Approach Heading',
                'name' => 'approach_title',
                'type' => 'text',
                'default_value' => "DIRECTOR'S APPROACH",
            ),
            array(
                'key' => 'field_person_approach_text',
                'label' => 'Approach',
                'name' => 'approach_text',
                'type' => 'textarea',
                'rows' => 4,
            ),
            array(
                'key' => 'field_person_themes',
                'label' => 'Storytelling Themes',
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
            // Contact Details
            array(
                'key' => 'field_person_tab_contact',
                'label' => 'Contact',
                'type' => 'tab',
                'placement' => 'top',
            ),
            array(
                'key' => 'field_person_email',
                'label' => 'Email',
                'name' => 'contact_email',
                'type' => 'email',
            ),
            array(
                'key' => 'field_person_phone',
                'label' => 'Phone',
                'name' => 'contact_phone',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_portfolio',
                'label' => 'Website',
                'name' => 'contact_portfolio',
                'type' => 'text',
            ),
            array(
                'key' => 'field_person_contact_location',
                'label' => 'Contact Location',
                'name' => 'contact_location',
                'type' => 'text',
                
            ),
            array(
                'key' => 'field_person_tab_credits',
                'label' => 'Credits & Recognition',
                'type' => 'tab',
                'placement' => 'top',
            ),
            // Current Project (Feature in Development) - Group Field
            array(
                'key' => 'field_person_current_project',
                'label' => 'Current Project',
                'name' => 'current_project',
                'type' => 'group',
                'layout' => 'block',
                'sub_fields' => array(
                    array(
                        'key' => 'field_person_cp_title',
                        'label' => 'Project Title',
                        'name' => 'title',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_cp_role',
                        'label' => 'Your Role',
                        'name' => 'role',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_cp_status',
                        'label' => 'Status',
                        'name' => 'status',
                        'type' => 'text',
                         'placeholder' => 'In Development',
                    ),
                    array(
                        'key' => 'field_person_cp_desc',
                        'label' => 'Description',
                        'name' => 'desc',
                        'type' => 'textarea',
                        'rows' => 3,
                    ),
                ),
            ),
            // Feature Experience - Group Field
            array(
                'key' => 'field_person_feature_experience',
                'label' => 'Feature Experience',
                'name' => 'feature_experience',
                'type' => 'group',
                'layout' => 'block',
                'sub_fields' => array(
                    array(
                        'key' => 'field_person_fe_title',
                        'label' => 'Production Title',
                        'name' => 'title',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_fe_role',
                        'label' => 'Your Credit / Role',
                        'name' => 'role',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_fe_desc',
                        'label' => 'Description',
                        'name' => 'desc',
                        'type' => 'textarea',
                        'rows' => 3,
                    ),
                    array(
                        'key' => 'field_person_fe_awards',
                        'label' => 'Festival & Industry Honors (one per line)',
                        'name' => 'awards',
                        'type' => 'textarea',
                        'rows' => 3,
                         'placeholder' => 'One award per line',
                    ),
                ),
            ),
            // Debut / Breakthrough Work - Group Field
            array(
                'key' => 'field_person_debut_work',
                'label' => 'Breakthrough / Debut Work',
                'name' => 'debut_work',
                'type' => 'group',
                'layout' => 'block',
                'sub_fields' => array(
                    array(
                        'key' => 'field_person_dw_title',
                        'label' => 'Work Title',
                        'name' => 'title',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_dw_role',
                        'label' => 'Your Role',
                        'name' => 'role',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_person_dw_desc',
                        'label' => 'Description',
                        'name' => 'desc',
                        'type' => 'textarea',
                        'rows' => 3,
                    ),
                ),
            ),
            array(
                'key' => 'field_person_order',
                'label' => 'Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 999,
            ),
            array(
                'key' => 'field_person_tab_highlights',
                'label' => 'Additional Highlights',
                'type' => 'tab',
                'placement' => 'top',
            ),
            // NEW: Profile Highlights (repeatable as JSON)
            array(
                'key' => 'field_person_profile_highlights',
                'label' => 'Profile Highlights',
                'name' => 'profile_highlights',
                'type' => 'textarea',
                'rows' => 3,
                 'placeholder' => 'One highlight per line',
            ),
            // NEW: Philosophy
            array(
                'key' => 'field_person_philosophy',
                'label' => 'Philosophy',
                'name' => 'philosophy',
                'type' => 'textarea',
                'rows' => 3,
                
            ),
            // NEW: Filmography (repeatable entries as JSON)
            array(
                'key' => 'field_person_filmography',
                'label' => 'Filmography & Active Slate',
                'name' => 'filmography',
                'type' => 'textarea',
                'rows' => 3,
                 'placeholder' => 'Title | Role | Year | Status',
            ),
            // NEW: Festival & Industry Honors
            array(
                'key' => 'field_person_festivals',
                'label' => 'Festivals & Honors',
                'name' => 'festivals',
                'type' => 'textarea',
                'rows' => 3,
                 'placeholder' => 'Title | Year | Award',
            ),
            // NEW: Breakthrough Work
            array(
                'key' => 'field_person_breakthrough',
                'label' => 'Breakthrough Work',
                'name' => 'breakthrough_work',
                'type' => 'textarea',
                'rows' => 3,
                 'placeholder' => 'Title | Role | Description',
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
        'title' => 'Service Details',
        'fields' => array(
            array(
                'key' => 'field_srv_number',
                'label' => 'Number',
                'name' => 'number',
                'type' => 'text',
                
            ),
            array(
                'key' => 'field_srv_discipline',
                'label' => 'Discipline',
                'name' => 'discipline',
                'type' => 'text',
                
            ),
            array(
                'key' => 'field_srv_tagline',
                'label' => 'Tagline',
                'name' => 'tagline',
                'type' => 'text',
            ),
            array(
                'key' => 'field_srv_summary',
                'label' => 'Short Summary',
                'name' => 'summary',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_srv_highlights',
                'label' => 'Highlights / Capabilities',
                'name' => 'highlights',
                'type' => 'textarea',
                'rows' => 3,
            ),
            array(
                'key' => 'field_srv_tools',
                'label' => 'Tools & Packages',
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
                'key' => 'field_srv_alt_text',
                'label' => 'Image Alt Text',
                'name' => 'alt_text',
                'type' => 'text',
            ),
            array(
                'key' => 'field_srv_order',
                'label' => 'Order',
                'name' => 'display_order',
                'type' => 'number',
                'default_value' => 999,
            ),
            array(
                'key' => 'field_srv_active',
                'label' => 'Active',
                'name' => 'active',
                'type' => 'true_false',
                'ui' => 1,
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

    // 4. Blog Article Details. The WordPress title, editor, excerpt, categories,
    // tags and Featured Image remain the primary editing controls.
    acf_add_local_field_group( array(
        'key' => 'group_gyan_blog_details',
        'title' => 'Article Details',
        'fields' => array(
            array(
                'key' => 'field_blog_read_time',
                'label' => 'Reading Time',
                'name' => 'read_time',
                'type' => 'text',
                'placeholder' => '5 min read',
            ),
            array(
                'key' => 'field_blog_author_name',
                'label' => 'Display Author',
                'name' => 'author_name',
                'type' => 'text',
                'placeholder' => 'Leave blank to use WordPress author',
            ),
            array(
                'key' => 'field_blog_author_role',
                'label' => 'Author Role',
                'name' => 'author_role',
                'type' => 'text',
                'placeholder' => 'Director of Photography',
            ),
            array(
                'key' => 'field_blog_featured',
                'label' => 'Featured Article',
                'name' => 'featured',
                'type' => 'true_false',
                'ui' => 1,
                'default_value' => 0,
            ),
            array(
                'key' => 'field_blog_pull_quote',
                'label' => 'Pull Quote',
                'name' => 'pull_quote',
                'type' => 'textarea',
                'rows' => 2,
            ),
            array(
                'key' => 'field_blog_takeaways',
                'label' => 'Key Takeaways',
                'name' => 'takeaways',
                'type' => 'textarea',
                'rows' => 4,
                'placeholder' => 'One takeaway per line',
            ),
            array(
                'key' => 'field_blog_alt_text',
                'label' => 'Featured Image Alt Text',
                'name' => 'alt_text',
                'type' => 'text',
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'post',
                ),
            ),
        ),
        'position' => 'side',
        'style' => 'default',
        'label_placement' => 'top',
        'instruction_placement' => 'field',
        'active' => true,
    ) );

}
add_action( 'acf/init', 'gyan_register_acf_field_groups' );

/**
 * Fallback project details meta box, used only when ACF is not active.
 * Keeps the standalone plugin fully editable without duplicating the ACF UI.
 */
function gyan_project_detail_fields() {
    return array(
        'project_number'   => array( 'Project Index Number', 'text' ),
        'role'             => array( 'Production Role', 'text' ),
        'category_label'   => array( 'Display Category', 'text' ),
        'tag'              => array( 'Badge Tag', 'text' ),
        'director'         => array( 'Director', 'text' ),
        'producer'         => array( 'Producer / Studio', 'text' ),
        'location'         => array( 'Location / Region', 'text' ),
        'year'             => array( 'Release Year / Timeline', 'text' ),
        'runtime'          => array( 'Runtime / Format', 'text' ),
        'camera_optics'    => array( 'Camera & Optics', 'text' ),
        'production_date'  => array( 'Production Date', 'text' ),
        'client_brand'     => array( 'Client / Brand', 'text' ),
        'status'           => array( 'Project Status', 'text' ),
        'short_description'=> array( 'Short Description', 'textarea' ),
        'seo_title'        => array( 'SEO Title', 'text' ),
        'seo_description'  => array( 'SEO Description', 'textarea' ),
    );
}

function gyan_register_project_details_metabox() {
    if ( function_exists( 'acf_add_local_field_group' ) ) {
        return;
    }
    add_meta_box(
        'gyan_project_details_meta',
        __( 'Project Details & Metadata', 'gyan-cineart-core' ),
        'gyan_render_project_details_metabox',
        'projects',
        'normal',
        'default'
    );
}
add_action( 'add_meta_boxes', 'gyan_register_project_details_metabox' );

function gyan_render_project_details_metabox( $post ) {
    wp_nonce_field( 'gyan_project_details_nonce_action', 'gyan_project_details_nonce' );
    ?>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;">
        <?php foreach ( gyan_project_detail_fields() as $key => $config ) : ?>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#50575e;<?php echo 'textarea' === $config[1] ? 'grid-column:1/-1;' : ''; ?>">
                <span><?php echo esc_html( $config[0] ); ?></span>
                <?php if ( 'textarea' === $config[1] ) : ?>
                    <textarea name="gyan_project_<?php echo esc_attr( $key ); ?>" rows="2" class="widefat"><?php echo esc_textarea( get_post_meta( $post->ID, $key, true ) ); ?></textarea>
                <?php else : ?>
                    <input type="text" name="gyan_project_<?php echo esc_attr( $key ); ?>" class="widefat" value="<?php echo esc_attr( get_post_meta( $post->ID, $key, true ) ); ?>" />
                <?php endif; ?>
            </label>
        <?php endforeach; ?>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#50575e;">
            <input type="checkbox" name="gyan_project_featured" value="1" <?php checked( get_post_meta( $post->ID, 'featured', true ), true ); ?> />
            <span><?php _e( 'Featured / Highlighted', 'gyan-cineart-core' ); ?></span>
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#50575e;">
            <span><?php _e( 'Display Order', 'gyan-cineart-core' ); ?></span>
            <input type="number" name="gyan_project_display_order" class="widefat" value="<?php echo esc_attr( get_post_meta( $post->ID, 'display_order', true ) ); ?>" />
        </label>
    </div>
    <p class="description"><?php _e( 'Install ACF to manage these fields with the ACF field groups instead.', 'gyan-cineart-core' ); ?></p>
    <?php
}

function gyan_save_project_details_metabox( $post_id, $post ) {
    if ( ! isset( $_POST['gyan_project_details_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['gyan_project_details_nonce'] ) ), 'gyan_project_details_nonce_action' ) ) {
        return;
    }
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }
    if ( ! current_user_can( 'edit_post', $post_id ) || 'projects' !== $post->post_type ) {
        return;
    }

    foreach ( gyan_project_detail_fields() as $key => $config ) {
        $input_name = 'gyan_project_' . $key;
        if ( ! isset( $_POST[ $input_name ] ) ) {
            continue;
        }
        $value = wp_unslash( $_POST[ $input_name ] );
        $value = 'textarea' === $config[1] ? sanitize_textarea_field( $value ) : sanitize_text_field( $value );
        update_post_meta( $post_id, $key, $value );
    }

    update_post_meta( $post_id, 'featured', isset( $_POST['gyan_project_featured'] ) ? 1 : 0 );
    if ( isset( $_POST['gyan_project_display_order'] ) ) {
        update_post_meta( $post_id, 'display_order', absint( wp_unslash( $_POST['gyan_project_display_order'] ) ) );
    }
}
add_action( 'save_post', 'gyan_save_project_details_metabox', 10, 2 );
