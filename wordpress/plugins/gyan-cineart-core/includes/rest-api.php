<?php
/**
 * REST API enhancements and custom endpoints for Gyan CineArt Headless CMS
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register custom REST API routes
 */
function gyan_register_rest_routes() {
    // 1. Global site settings endpoints (registered under both wp/v2 and gyan-cineart/v1 for flexible API base URLs)
    register_rest_route( 'wp/v2', '/site-settings', array(
        array(
            'methods'             => WP_REST_Server::READABLE,
            'callback'            => 'gyan_rest_get_settings',
            'permission_callback' => '__return_true',
        ),
        array(
            'methods'             => WP_REST_Server::CREATABLE,
            'callback'            => 'gyan_rest_update_settings',
            'permission_callback' => function() {
                return current_user_can( 'manage_options' );
            },
        ),
    ) );

    register_rest_route( 'gyan-cineart/v1', '/settings', array(
        array(
            'methods'             => WP_REST_Server::READABLE,
            'callback'            => 'gyan_rest_get_settings',
            'permission_callback' => '__return_true',
        ),
        array(
            'methods'             => WP_REST_Server::CREATABLE,
            'callback'            => 'gyan_rest_update_settings',
            'permission_callback' => function() {
                return current_user_can( 'manage_options' );
            },
        ),
    ) );
}
add_action( 'rest_api_init', 'gyan_register_rest_routes' );

/**
 * Get Site Settings via REST
 */
function gyan_rest_get_settings() {
    $settings = get_option( 'gyan_cineart_settings', array() );

    // Prefer WordPress Media Library attachments. Never point the frontend at
    // image paths that only existed in the old React public directory.
    if ( ! isset( $settings['hero'] ) || ! is_array( $settings['hero'] ) ) {
        $settings['hero'] = array();
    }
    $hero_id = absint( $settings['hero']['imageId'] ?? 0 );
    $hero_url = $hero_id ? wp_get_attachment_image_url( $hero_id, 'full' ) : false;
    if ( ! $hero_url ) {
        $existing_hero = $settings['hero']['image'] ?? '';
        $hero_url = ( is_string( $existing_hero ) && preg_match( '#^https?://#i', $existing_hero ) )
            ? esc_url_raw( $existing_hero )
            : gyan_fallback_image_url();
    }
    $settings['hero']['image'] = $hero_url;
    $settings['hero']['imageAvif'] = '';
    $settings['hero']['srcsetWebp'] = '';
    $settings['hero']['srcsetAvif'] = '';

    if ( isset( $settings['brand'] ) && is_array( $settings['brand'] ) ) {
        $logo_id = absint( $settings['brand']['logoId'] ?? 0 );
        $logo_url = $logo_id ? wp_get_attachment_image_url( $logo_id, 'full' ) : false;
        if ( $logo_url ) {
            $settings['brand']['logo'] = $logo_url;
        } elseif ( empty( $settings['brand']['logo'] ) || strpos( (string) $settings['brand']['logo'], '/images/' ) === 0 ) {
            $settings['brand']['logo'] = gyan_fallback_image_url();
        }
    }

    if ( isset( $settings['collaboration'] ) && is_array( $settings['collaboration'] ) ) {
        $collab_id = absint( $settings['collaboration']['imageId'] ?? 0 );
        $collab_url = $collab_id ? wp_get_attachment_image_url( $collab_id, 'full' ) : false;
        if ( $collab_url ) {
            $settings['collaboration']['image'] = $collab_url;
        } elseif ( empty( $settings['collaboration']['image'] ) || strpos( (string) $settings['collaboration']['image'], '/images/' ) === 0 ) {
            $settings['collaboration']['image'] = gyan_fallback_image_url();
        }
    }

    return rest_ensure_response( $settings );
}

/**
 * Update Site Settings via REST
 */
function gyan_rest_update_settings( WP_REST_Request $request ) {
    $params = $request->get_json_params();
    if ( ! empty( $params ) ) {
        update_option( 'gyan_cineart_settings', $params );
        return rest_ensure_response( array( 'success' => true, 'settings' => $params ) );
    }
    return new WP_Error( 'invalid_data', 'No valid data provided', array( 'status' => 400 ) );
}

/**
 * Helper to get featured image url or meta image
 */
function gyan_fallback_image_url() {
    return GYAN_CORE_URL . 'assets/fallback-cinema.svg';
}

function gyan_get_post_image_url( $post_id, $meta_key = '' ) {
    $thumbnail_id = get_post_thumbnail_id( $post_id );
    if ( $thumbnail_id ) {
        $img = wp_get_attachment_image_url( $thumbnail_id, 'full' );
        if ( $img ) {
            return $img;
        }
    }
    if ( $meta_key ) {
        $meta = get_post_meta( $post_id, $meta_key, true );
        if ( is_string( $meta ) && filter_var( $meta, FILTER_VALIDATE_URL ) && in_array( strtolower( (string) wp_parse_url( $meta, PHP_URL_SCHEME ) ), array( 'http', 'https' ), true ) ) {
            return esc_url_raw( $meta );
        }
    }
    return gyan_fallback_image_url();
}

function gyan_get_post_image_alt( $post_id, $fallback = '' ) {
    $custom_alt = get_post_meta( $post_id, 'alt_text', true );
    if ( is_string( $custom_alt ) && '' !== trim( $custom_alt ) ) {
        return sanitize_text_field( $custom_alt );
    }

    $thumbnail_id = get_post_thumbnail_id( $post_id );
    if ( $thumbnail_id ) {
        $media_alt = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );
        if ( is_string( $media_alt ) && '' !== trim( $media_alt ) ) {
            return sanitize_text_field( $media_alt );
        }
    }

    return $fallback ? sanitize_text_field( $fallback ) : '';
}

/**
 * Helper to safely decode JSON or split string by newlines
 */
function gyan_parse_array_field( $raw ) {
    if ( empty( $raw ) ) {
        return array();
    }
    if ( is_array( $raw ) ) {
        return $raw;
    }
    $decoded = json_decode( $raw, true );
    if ( json_last_error() === JSON_ERROR_NONE && is_array( $decoded ) ) {
        return $decoded;
    }
    // Fall back to newline or comma separation
    $lines = preg_split( '/\r\n|\r|\n/', trim( $raw ) );
    if ( count( $lines ) > 1 ) {
        return array_values( array_filter( array_map( 'trim', $lines ) ) );
    }
    // Check comma separation
    $parts = explode( ',', $raw );
    return array_values( array_filter( array_map( 'trim', $parts ) ) );
}

/**
 * Helper to safely decode JSON object
 */
function gyan_parse_object_field( $raw ) {
    if ( empty( $raw ) ) {
        return null;
    }
    if ( is_array( $raw ) ) {
        return $raw;
    }
    $decoded = json_decode( $raw, true );
    if ( json_last_error() === JSON_ERROR_NONE && is_array( $decoded ) ) {
        return $decoded;
    }
    return $raw;
}

/**
 * Filter REST API response for Projects
 */
add_filter( 'rest_prepare_projects', function( $response, $post, $request ) {
    $data = $response->get_data();
    $post_id = $post->ID;

    // Build normalized object matching siteData.js schema
    $meta = get_post_meta( $post_id );
    $get_m = function( $k, $d = '' ) use ( $meta ) {
        return isset( $meta[$k][0] ) ? maybe_unserialize( $meta[$k][0] ) : $d;
    };

    $imageUrl = gyan_get_post_image_url( $post_id, 'image_url' );
    // Build BTS Gallery from attachment data or fallback to legacy array
    $bts_gallery = gyan_get_project_gallery( $post_id );

    $highlights_raw = $get_m( 'highlights', '' );
    $highlights = gyan_parse_array_field( $highlights_raw );

    $tools_raw = $get_m( 'tools', '' );
    $tools = gyan_parse_array_field( $tools_raw );

    // Get categories
    $terms = wp_get_post_terms( $post_id, 'project_category', array( 'fields' => 'names' ) );
    $category_label = $get_m( 'category_label', ! empty( $terms ) ? implode( ' · ', $terms ) : 'Feature Film' );

    // ─── Trailer / Reel Resolution with Predictable Priority ───
    $has_trailer_meta = metadata_exists( 'post', $post_id, '_gyan_trailer_external_url' );
    $raw_external_url = $has_trailer_meta 
        ? get_post_meta( $post_id, '_gyan_trailer_external_url', true )
        : $get_m( 'trailer_youtube_url', '' );

    $raw_video_id = (int) get_post_meta( $post_id, '_gyan_trailer_video_id', true );
    $uploaded_video_url = '';
    $uploaded_mime = '';
    $uploaded_filename = '';

    if ( $raw_video_id > 0 ) {
        $uploaded_video_url = wp_get_attachment_url( $raw_video_id );
        if ( $uploaded_video_url ) {
            $file_path = get_attached_file( $raw_video_id );
            $uploaded_filename = $file_path ? basename( $file_path ) : '';
            $uploaded_mime = get_post_mime_type( $raw_video_id );
        }
    }

    // Determine source priority
    $provider = ! empty( $raw_external_url ) && function_exists( 'gyan_parse_video_provider' ) ? gyan_parse_video_provider( $raw_external_url ) : null;

    $trailer_data = array(
        'sourceType'           => null,
        'url'                  => '',
        'externalUrl'          => $raw_external_url,
        'embedUrl'             => null,
        'directUrl'            => null,
        'platform'             => null,
        'uploadedVideoUrl'     => $uploaded_video_url,
        'uploadedAttachmentId' => $raw_video_id > 0 ? $raw_video_id : null,
        'uploadedFileName'     => $uploaded_filename,
        'mimeType'             => $uploaded_mime,
    );

    if ( $provider ) {
        // Priority 1: Valid External URL (YouTube / Vimeo)
        $trailer_data['sourceType'] = 'external';
        $trailer_data['url']        = $raw_external_url;
        $trailer_data['embedUrl']   = $provider['embedUrl'];
        $trailer_data['directUrl']  = $provider['directUrl'];
        $trailer_data['platform']   = $provider['provider'];
    } elseif ( ! empty( $uploaded_video_url ) ) {
        // Priority 2: Uploaded Video from Media Library
        $trailer_data['sourceType'] = 'uploaded';
        $trailer_data['url']        = $uploaded_video_url;
        $trailer_data['directUrl']  = $uploaded_video_url;
        $trailer_data['platform']   = 'HTML5 Video';
    }

    $normalized = array(
        'id'                => $post->post_name,
        'wp_id'             => $post_id,
        'number'            => $get_m( 'project_number', '01' ),
        'title'             => html_entity_decode( get_the_title( $post_id ) ),
        'role'              => $get_m( 'role', '' ),
        'category'          => $category_label,
        'tag'               => $get_m( 'tag', ! empty( $terms[0] ) ? $terms[0] : 'Feature Film' ),
        'director'          => $get_m( 'director', '' ),
        'producer'          => $get_m( 'producer', '' ),
        'location'          => $get_m( 'location', '' ),
        'year'              => $get_m( 'year', '' ),
        'runtime'           => $get_m( 'runtime', '' ),
        'cameraOptics'      => $get_m( 'camera_optics', '' ),
        'productionDate'    => $get_m( 'production_date', '' ),
        'clientBrand'       => $get_m( 'client_brand', '' ),
        'status'            => $get_m( 'status', '' ),
        'seoTitle'          => $get_m( 'seo_title', '' ),
        'seoDescription'    => $get_m( 'seo_description', '' ),
        'sections'          => array_values( array_filter( gyan_get_project_sections( $post_id ), function( $section ) {
            return ! empty( $section['enabled'] );
        } ) ),
        'trailer'           => $trailer_data,
        'trailerYoutubeUrl' => $trailer_data['url'],
        'trailerUrl'        => $trailer_data['url'],
        'description'       => ! empty( $post->post_content ) ? wp_strip_all_tags( $post->post_content ) : $get_m( 'short_description', '' ),
        'impact'            => $get_m( 'impact', '' ),
        'highlights'        => $highlights,
        'tools'             => $tools,
        'btsGallery'        => $bts_gallery,
        'image'             => $imageUrl,
        'imagePosition'     => $get_m( 'image_position', 'center' ),
        'alt'               => gyan_get_post_image_alt( $post_id, get_the_title( $post_id ) ),
        'link'              => '/portfolio',
        'featured'          => (bool) $get_m( 'featured', 1 ),
        'displayOrder'      => (int) $get_m( 'display_order', 999 ),
    );

    $data['normalized'] = $normalized;
    $response->set_data( $data );
    return $response;
}, 10, 3 );

/**
 * Filter REST API response for People
 */
add_filter( 'rest_prepare_people', function( $response, $post, $request ) {
    $data = $response->get_data();
    $post_id = $post->ID;

    $meta = get_post_meta( $post_id );
    $get_m = function( $k, $d = '' ) use ( $meta ) {
        return isset( $meta[$k][0] ) ? maybe_unserialize( $meta[$k][0] ) : $d;
    };

    $imageUrl = gyan_get_post_image_url( $post_id, 'image_url' );
    $labels = gyan_parse_array_field( $get_m( 'labels', '' ) );
    $storytellingThemes = gyan_parse_array_field( $get_m( 'storytelling_themes', '' ) );
    $skillsExpertise = gyan_parse_array_field( $get_m( 'skills_expertise', '' ) );

    // Paragraphs
    $paragraphs_raw = $get_m( 'paragraphs', '' );
    $paragraphs = gyan_parse_array_field( $paragraphs_raw );
    if ( empty( $paragraphs ) && ! empty( $post->post_content ) ) {
        $paragraphs = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n\r\n|\n\n/', wp_strip_all_tags( $post->post_content ) ) ) ) );
    }

    $currentProject = gyan_parse_object_field( $get_m( 'current_project', '' ) );
    $featureExperience = gyan_parse_object_field( $get_m( 'feature_experience', '' ) );
    $debutWork = gyan_parse_object_field( $get_m( 'debut_work', '' ) );

    // NEW: Profile Highlights
    $profileHighlights = gyan_parse_array_field( $get_m( 'profile_highlights', '' ) );

    // NEW: Philosophy
    $philosophy = $get_m( 'philosophy', '' );

    // NEW: Filmography & Active Slate
    $filmography = gyan_parse_object_field( $get_m( 'filmography', '' ) );

    // NEW: Festival & Industry Honors
    $festivals = gyan_parse_array_field( $get_m( 'festivals', '' ) );

    // NEW: Breakthrough Work
    $breakthroughWork = gyan_parse_array_field( $get_m( 'breakthrough_work', '' ) );

    $normalized = array(
        'id'                 => $post->post_name,
        'wp_id'              => $post_id,
        'name'               => html_entity_decode( get_the_title( $post_id ) ),
        'role'               => $get_m( 'role', '' ),
        'titleRole'          => $get_m( 'title_role', $get_m( 'role', '' ) ),
        'department'         => $get_m( 'department', 'Direction & Screenwriting' ),
        'location'           => $get_m( 'location', 'Sydney, NSW, Australia' ),
        'experience'         => $get_m( 'experience', '10+ Years Experience' ),
        'image'              => $imageUrl,
        'alt'                => gyan_get_post_image_alt( $post_id, get_the_title( $post_id ) ),
        'labels'             => $labels,
        'shortBio'           => $get_m( 'short_bio', ! empty( $paragraphs[0] ) ? $paragraphs[0] : '' ),
        'paragraphs'         => $paragraphs,
        'approachTitle'      => $get_m( 'approach_title', "DIRECTOR'S APPROACH" ),
        'approachText'       => $get_m( 'approach_text', '' ),
        'currentProject'     => $currentProject,
        'featureExperience'  => $featureExperience,
        'debutWork'          => $debutWork,
        'storytellingThemes' => $storytellingThemes,
        'skillsExpertise'    => $skillsExpertise,
        'education'          => $get_m( 'education', '' ),
        'contact'            => array(
            'email'     => $get_m( 'contact_email', '' ),
            'phone'     => $get_m( 'contact_phone', '' ),
            'portfolio' => $get_m( 'contact_portfolio', '' ),
            'location'  => $get_m( 'contact_location', $get_m( 'location', '' ) ),
        ),
        'displayOrder'       => (int) $get_m( 'display_order', 999 ),
        // NEW: Structured profile fields
        'profileHighlights'  => $profileHighlights,
        'philosophy'         => $philosophy,
        'filmography'        => $filmography,
        'festivals'          => $festivals,
        'breakthroughWork'   => $breakthroughWork,
    );

    $data['normalized'] = $normalized;
    $response->set_data( $data );
    return $response;
}, 10, 3 );

/**
 * Filter REST API response for Services
 */
add_filter( 'rest_prepare_services', function( $response, $post, $request ) {
    $data = $response->get_data();
    $post_id = $post->ID;

    $meta = get_post_meta( $post_id );
    $get_m = function( $k, $d = '' ) use ( $meta ) {
        return isset( $meta[$k][0] ) ? maybe_unserialize( $meta[$k][0] ) : $d;
    };

    $highlights = gyan_parse_array_field( $get_m( 'highlights', '' ) );
    $capabilities = gyan_parse_array_field( $get_m( 'capabilities', '' ) );
    $tools = gyan_parse_array_field( $get_m( 'tools', '' ) );

    $desc = ! empty( $post->post_content ) ? wp_strip_all_tags( $post->post_content ) : $get_m( 'summary', '' );

    $normalized = array(
        'id'            => $post->post_name,
        'wp_id'         => $post_id,
        'number'        => $get_m( 'number', '01' ),
        'discipline'    => $get_m( 'discipline', 'Development & Prep' ),
        'category'      => $get_m( 'category', $get_m( 'discipline', '' ) ),
        'title'         => html_entity_decode( get_the_title( $post_id ) ),
        'image'         => gyan_get_post_image_url( $post_id ),
        'alt'           => gyan_get_post_image_alt( $post_id, get_the_title( $post_id ) ),
        'tagline'       => $get_m( 'tagline', '' ),
        'description'   => $desc,
        'summary'       => $get_m( 'summary', $desc ),
        'highlights'    => $highlights,
        'capabilities'  => ! empty( $capabilities ) ? $capabilities : $highlights,
        'tools'         => $tools,
        'deliveryScope' => $get_m( 'delivery_scope', '' ),
        'displayOrder'  => (int) $get_m( 'display_order', 999 ),
        'active'        => (bool) $get_m( 'active', 1 ),
    );

    $data['normalized'] = $normalized;
    $response->set_data( $data );
    return $response;
}, 10, 3 );

/**
 * Filter REST API response for Blog Posts (native 'post')
 */
add_filter( 'rest_prepare_post', function( $response, $post, $request ) {
    $data = $response->get_data();
    $post_id = $post->ID;

    $meta = get_post_meta( $post_id );
    $get_m = function( $k, $d = '' ) use ( $meta ) {
        return isset( $meta[$k][0] ) ? maybe_unserialize( $meta[$k][0] ) : $d;
    };

    $imageUrl = gyan_get_post_image_url( $post_id, 'image_url' );
    $tags_objects = wp_get_post_tags( $post_id );
    $tags = ! empty( $tags_objects ) ? wp_list_pluck( $tags_objects, 'name' ) : array();

    $categories_objects = wp_get_post_categories( $post_id, array( 'fields' => 'all' ) );
    $category_name = ! empty( $categories_objects[0] ) && $categories_objects[0]->name !== 'Uncategorized' 
        ? $categories_objects[0]->name 
        : $get_m( 'category_label', 'Behind The Lens' );

    $specs = gyan_parse_object_field( $get_m( 'specs', '' ) );
    $takeaways = gyan_parse_array_field( $get_m( 'takeaways', '' ) );
    $sections = gyan_parse_object_field( $get_m( 'sections', '' ) );

    $normalized = array(
        'id'         => $post->post_name,
        'wp_id'      => $post_id,
        'title'      => html_entity_decode( get_the_title( $post_id ) ),
        'category'   => $category_name,
        'date'       => get_the_date( 'M Y', $post_id ),
        'readTime'   => $get_m( 'read_time', '5 min read' ),
        'author'     => $get_m( 'author_name', get_the_author_meta( 'display_name', $post->post_author ) ),
        'authorRole' => $get_m( 'author_role', 'Director of Photography' ),
        'excerpt'    => ! empty( $post->post_excerpt ) ? wp_strip_all_tags( $post->post_excerpt ) : wp_trim_words( wp_strip_all_tags( $post->post_content ), 30 ),
        'image'      => $imageUrl,
        'alt'        => gyan_get_post_image_alt( $post_id, get_the_title( $post_id ) ),
        'link'       => '/blog/' . $post->post_name,
        'featured'   => (bool) $get_m( 'featured', 0 ),
        'tags'       => $tags,
        'specs'      => $specs,
        'content'    => array(
            'intro'     => ! empty( $post->post_excerpt ) ? $post->post_excerpt : wp_strip_all_tags( $post->post_content ),
            'sections'  => is_array( $sections ) ? $sections : array(),
            'pullQuote' => $get_m( 'pull_quote', '' ),
            'takeaways' => is_array( $takeaways ) ? $takeaways : array(),
            'rawHtml'   => apply_filters( 'the_content', $post->post_content ),
        ),
    );

    $data['normalized'] = $normalized;
    $response->set_data( $data );
    return $response;
}, 10, 3 );
