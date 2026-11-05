<?php
/**
 * Shared WordPress Media Library admin assets.
 *
 * The legacy "Behind the Scenes Gallery" meta box has been replaced by the
 * Project Content Sections gallery. Existing gallery data is still read by
 * gyan_get_project_gallery() for backward compatibility.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Enqueue WordPress Media Library scripts on Project edit screens & Settings page.
 */
function gyan_enqueue_gallery_admin_assets( $hook ) {
    global $post;

    $is_project_screen = ( 'post.php' === $hook || 'post-new.php' === $hook ) && isset( $post->post_type ) && 'projects' === $post->post_type;
    $is_settings_screen = ( 'toplevel_page_gyan-cineart-settings' === $hook );

    if ( $is_project_screen || $is_settings_screen ) {
        wp_enqueue_media();
        wp_enqueue_script( 'jquery-ui-sortable' );
    }
}
add_action( 'admin_enqueue_scripts', 'gyan_enqueue_gallery_admin_assets' );
