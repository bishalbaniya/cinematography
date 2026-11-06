<?php
/**
 * Register Custom Post Types for Gyan CineArt Headless CMS
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function gyan_register_custom_post_types() {
    // 1. Projects Custom Post Type
    $project_labels = array(
        'name'               => _x( 'Projects', 'post type general name', 'gyan-cineart-core' ),
        'singular_name'      => _x( 'Project', 'post type singular name', 'gyan-cineart-core' ),
        'menu_name'          => _x( 'Projects', 'admin menu', 'gyan-cineart-core' ),
        'name_admin_bar'     => _x( 'Project', 'add new on admin bar', 'gyan-cineart-core' ),
        'add_new'            => _x( 'Add New Project', 'project', 'gyan-cineart-core' ),
        'add_new_item'       => __( 'Add New Project', 'gyan-cineart-core' ),
        'new_item'           => __( 'New Project', 'gyan-cineart-core' ),
        'edit_item'          => __( 'Edit Project', 'gyan-cineart-core' ),
        'view_item'          => __( 'View Project', 'gyan-cineart-core' ),
        'all_items'          => __( 'All Projects', 'gyan-cineart-core' ),
        'search_items'       => __( 'Search Projects', 'gyan-cineart-core' ),
        'not_found'          => __( 'No projects found.', 'gyan-cineart-core' ),
        'not_found_in_trash' => __( 'No projects found in Trash.', 'gyan-cineart-core' ),
    );

    register_post_type( 'projects', array(
        'labels'             => $project_labels,
        'description'        => __( 'Filmography and client productions showcase.', 'gyan-cineart-core' ),
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'portfolio', 'with_front' => false ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 5,
        'menu_icon'          => 'dashicons-video-alt3',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
        'show_in_rest'       => true,
        'rest_base'          => 'projects',
        'rest_controller_class' => 'WP_REST_Posts_Controller',
    ) );

    // 2. People Custom Post Type
    $people_labels = array(
        'name'               => _x( 'People', 'post type general name', 'gyan-cineart-core' ),
        'singular_name'      => _x( 'Person', 'post type singular name', 'gyan-cineart-core' ),
        'menu_name'          => _x( 'People', 'admin menu', 'gyan-cineart-core' ),
        'name_admin_bar'     => _x( 'Person', 'add new on admin bar', 'gyan-cineart-core' ),
        'add_new'            => _x( 'Add New Person', 'person', 'gyan-cineart-core' ),
        'add_new_item'       => __( 'Add New Person', 'gyan-cineart-core' ),
        'new_item'           => __( 'New Person', 'gyan-cineart-core' ),
        'edit_item'          => __( 'Edit Person', 'gyan-cineart-core' ),
        'view_item'          => __( 'View Person', 'gyan-cineart-core' ),
        'all_items'          => __( 'All People', 'gyan-cineart-core' ),
        'search_items'       => __( 'Search People', 'gyan-cineart-core' ),
        'not_found'          => __( 'No people found.', 'gyan-cineart-core' ),
        'not_found_in_trash' => __( 'No people found in Trash.', 'gyan-cineart-core' ),
    );

    register_post_type( 'people', array(
        'labels'             => $people_labels,
        'description'        => __( 'Key creative voices, directors, producers, and crew.', 'gyan-cineart-core' ),
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'people', 'with_front' => false ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 6,
        'menu_icon'          => 'dashicons-groups',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
        'show_in_rest'       => true,
        'rest_base'          => 'people',
        'rest_controller_class' => 'WP_REST_Posts_Controller',
    ) );

    // 3. Services Custom Post Type
    $service_labels = array(
        'name'               => _x( 'Services', 'post type general name', 'gyan-cineart-core' ),
        'singular_name'      => _x( 'Service', 'post type singular name', 'gyan-cineart-core' ),
        'menu_name'          => _x( 'Services', 'admin menu', 'gyan-cineart-core' ),
        'name_admin_bar'     => _x( 'Service', 'add new on admin bar', 'gyan-cineart-core' ),
        'add_new'            => _x( 'Add New Service', 'service', 'gyan-cineart-core' ),
        'add_new_item'       => __( 'Add New Service', 'gyan-cineart-core' ),
        'new_item'           => __( 'New Service', 'gyan-cineart-core' ),
        'edit_item'          => __( 'Edit Service', 'gyan-cineart-core' ),
        'view_item'          => __( 'View Service', 'gyan-cineart-core' ),
        'all_items'          => __( 'All Services', 'gyan-cineart-core' ),
        'search_items'       => __( 'Search Services', 'gyan-cineart-core' ),
        'not_found'          => __( 'No services found.', 'gyan-cineart-core' ),
        'not_found_in_trash' => __( 'No services found in Trash.', 'gyan-cineart-core' ),
    );

    register_post_type( 'services', array(
        'labels'             => $service_labels,
        'description'        => __( 'Film production capabilities and service offerings.', 'gyan-cineart-core' ),
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'services', 'with_front' => false ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 7,
        'menu_icon'          => 'dashicons-camera',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
        'show_in_rest'       => true,
        'rest_base'          => 'services',
        'rest_controller_class' => 'WP_REST_Posts_Controller',
    ) );
}
add_action( 'init', 'gyan_register_custom_post_types' );


/**
 * Give native WordPress posts a clear Blog label in the admin menu.
 * The REST API remains the standard /wp/v2/posts endpoint.
 */
add_filter( 'post_type_labels_post', function( $labels ) {
    $labels->name = __( 'Blog', 'gyan-cineart-core' );
    $labels->singular_name = __( 'Article', 'gyan-cineart-core' );
    $labels->menu_name = __( 'Blog', 'gyan-cineart-core' );
    $labels->name_admin_bar = __( 'Article', 'gyan-cineart-core' );
    $labels->add_new = __( 'Add Article', 'gyan-cineart-core' );
    $labels->add_new_item = __( 'Add New Article', 'gyan-cineart-core' );
    $labels->edit_item = __( 'Edit Article', 'gyan-cineart-core' );
    $labels->new_item = __( 'New Article', 'gyan-cineart-core' );
    $labels->view_item = __( 'View Article', 'gyan-cineart-core' );
    $labels->all_items = __( 'All Articles', 'gyan-cineart-core' );
    $labels->search_items = __( 'Search Articles', 'gyan-cineart-core' );
    $labels->not_found = __( 'No articles found.', 'gyan-cineart-core' );
    $labels->not_found_in_trash = __( 'No articles found in Trash.', 'gyan-cineart-core' );
    return $labels;
} );
