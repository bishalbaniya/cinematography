<?php
/**
 * Plugin Name: Gyan CineArt Core CMS
 * Plugin URI: https://gyancineart.com
 * Description: Headless CMS functionality for Gyan CineArt film production website, including custom post types, taxonomies, ACF field groups, REST API endpoints, and global site settings.
 * Version: 1.1.0
 * Author: Gyan CineArt Engineering
 * Author URI: https://gyancineart.com
 * Text Domain: gyan-cineart-core
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'GYAN_CORE_VERSION', '1.1.0' );
define( 'GYAN_CORE_PATH', plugin_dir_path( __FILE__ ) );
define( 'GYAN_CORE_URL', plugin_dir_url( __FILE__ ) );

// Load modular includes
require_once GYAN_CORE_PATH . 'includes/post-types.php';
require_once GYAN_CORE_PATH . 'includes/taxonomies.php';
require_once GYAN_CORE_PATH . 'includes/fields.php';
require_once GYAN_CORE_PATH . 'includes/gallery.php';
require_once GYAN_CORE_PATH . 'includes/project-sections.php';
require_once GYAN_CORE_PATH . 'includes/trailer.php';
require_once GYAN_CORE_PATH . 'includes/settings.php';
require_once GYAN_CORE_PATH . 'includes/contact.php';
require_once GYAN_CORE_PATH . 'includes/rest-api.php';

// Enable CORS for Headless React requests
add_action( 'init', function() {
    if ( ! headers_sent() ) {
        header( 'Access-Control-Allow-Origin: *' );
        header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE' );
        header( 'Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization' );
    }
});


/**
 * ACF Free provides the editable profile/service/article field groups.
 */
add_action( 'admin_notices', function() {
    if ( ! current_user_can( 'activate_plugins' ) || function_exists( 'acf_add_local_field_group' ) ) {
        return;
    }
    echo '<div class="notice notice-warning"><p><strong>Gyan CineArt:</strong> Install and activate Advanced Custom Fields (Free) to edit the extended People, Services, Projects and Blog fields.</p></div>';
} );
