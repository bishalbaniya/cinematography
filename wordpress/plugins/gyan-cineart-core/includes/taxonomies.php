<?php
/**
 * Register Custom Taxonomies for Gyan CineArt Headless CMS
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function gyan_register_custom_taxonomies() {
    $labels = array(
        'name'              => _x( 'Project Categories', 'taxonomy general name', 'gyan-cineart-core' ),
        'singular_name'     => _x( 'Project Category', 'taxonomy singular name', 'gyan-cineart-core' ),
        'search_items'      => __( 'Search Categories', 'gyan-cineart-core' ),
        'all_items'         => __( 'All Categories', 'gyan-cineart-core' ),
        'parent_item'       => __( 'Parent Category', 'gyan-cineart-core' ),
        'parent_item_colon' => __( 'Parent Category:', 'gyan-cineart-core' ),
        'edit_item'         => __( 'Edit Category', 'gyan-cineart-core' ),
        'update_item'       => __( 'Update Category', 'gyan-cineart-core' ),
        'add_new_item'      => __( 'Add New Category', 'gyan-cineart-core' ),
        'new_item_name'     => __( 'New Category Name', 'gyan-cineart-core' ),
        'menu_name'         => __( 'Categories', 'gyan-cineart-core' ),
    );

    register_taxonomy( 'project_category', array( 'projects' ), array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'show_ui'           => true,
        'show_admin_column' => true,
        'query_var'         => true,
        'rewrite'           => array( 'slug' => 'project-category' ),
        'show_in_rest'      => true,
        'rest_base'         => 'project_categories',
    ) );
}
add_action( 'init', 'gyan_register_custom_taxonomies' );
