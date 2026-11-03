<?php
/**
 * Contact Submission Management for Gyan CineArt Headless CMS
 * Handles public submissions, spam protection, rate limiting, email notification,
 * and WordPress Admin management (view, status changes, search, filtering).
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register private Custom Post Type for Contact Submissions
 */
function gyan_register_contact_post_type() {
    register_post_type( 'gyan_contact_sub', array(
        'labels' => array(
            'name'          => __( 'Contact Submissions', 'gyan-cineart-core' ),
            'singular_name' => __( 'Contact Submission', 'gyan-cineart-core' ),
        ),
        'public'             => false,
        'publicly_queryable' => false,
        'show_ui'            => false,
        'show_in_menu'       => false,
        'show_in_rest'       => false,
        'supports'           => array( 'title' ),
        'capability_type'    => 'post',
        'capabilities'       => array(
            'create_posts' => false, // Only programmatic creation
        ),
        'map_meta_cap'       => true,
    ) );
}
add_action( 'init', 'gyan_register_contact_post_type' );

/**
 * Get count of unread submissions
 */
function gyan_get_unread_submissions_count() {
    $args = array(
        'post_type'      => 'gyan_contact_sub',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'fields'         => 'ids',
        'meta_query'     => array(
            array(
                'key'   => '_status',
                'value' => 'unread',
            ),
        ),
    );
    $query = new WP_Query( $args );
    return (int) $query->found_posts;
}

/**
 * Register Top-Level Admin Menu for Contact Submissions
 */
function gyan_register_contact_admin_menu() {
    $unread = gyan_get_unread_submissions_count();
    $badge = $unread > 0 
        ? sprintf( ' <span class="awaiting-mod count-%d" style="background:#c9924a;color:#fff;font-weight:700;border-radius:10px;padding:2px 7px;font-size:10px;margin-left:4px;"><span class="pending-count">%d</span></span>', $unread, $unread ) 
        : '';

    add_menu_page(
        __( 'Contact Submissions', 'gyan-cineart-core' ),
        __( 'Inquiries', 'gyan-cineart-core' ) . $badge,
        'manage_options',
        'gyan-contact-submissions',
        'gyan_render_contact_submissions_admin',
        'dashicons-email-alt',
        25
    );
}
add_action( 'admin_menu', 'gyan_register_contact_admin_menu' );

/**
 * Render Contact Submissions Admin Management Page
 */
function gyan_render_contact_submissions_admin() {
    if ( ! current_user_can( 'manage_options' ) ) {
        wp_die( __( 'You do not have sufficient permissions to access this page.', 'gyan-cineart-core' ) );
    }

    // Handle Actions (Mark Read, Unread, Replied, Delete)
    if ( isset( $_GET['action'], $_GET['sub_id'] ) && check_admin_referer( 'gyan_sub_action_' . (int) $_GET['sub_id'] ) ) {
        $sub_id = (int) $_GET['sub_id'];
        $action = sanitize_text_field( $_GET['action'] );

        if ( 'mark_read' === $action ) {
            update_post_meta( $sub_id, '_status', 'read' );
            echo '<div class="notice notice-success is-dismissible"><p>' . __( 'Submission marked as Read.', 'gyan-cineart-core' ) . '</p></div>';
        } elseif ( 'mark_unread' === $action ) {
            update_post_meta( $sub_id, '_status', 'unread' );
            echo '<div class="notice notice-info is-dismissible"><p>' . __( 'Submission marked as Unread.', 'gyan-cineart-core' ) . '</p></div>';
        } elseif ( 'mark_replied' === $action ) {
            update_post_meta( $sub_id, '_status', 'replied' );
            echo '<div class="notice notice-success is-dismissible"><p>' . __( 'Submission marked as Replied.', 'gyan-cineart-core' ) . '</p></div>';
        } elseif ( 'delete' === $action ) {
            wp_delete_post( $sub_id, true );
            echo '<div class="notice notice-warning is-dismissible"><p>' . __( 'Submission permanently deleted.', 'gyan-cineart-core' ) . '</p></div>';
        }
    }

    $current_tab = isset( $_GET['status'] ) ? sanitize_text_field( $_GET['status'] ) : 'all';
    $search_term = isset( $_GET['s'] ) ? sanitize_text_field( trim( $_GET['s'] ) ) : '';

    // Count queries for status tabs
    $counts = array(
        'all'     => 0,
        'unread'  => 0,
        'read'    => 0,
        'replied' => 0,
    );

    $all_posts = get_posts( array(
        'post_type'      => 'gyan_contact_sub',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'fields'         => 'ids',
    ) );
    $counts['all'] = count( $all_posts );

    foreach ( $all_posts as $pid ) {
        $st = get_post_meta( $pid, '_status', true );
        if ( isset( $counts[ $st ] ) ) {
            $counts[ $st ]++;
        }
    }

    // Build main query
    $query_args = array(
        'post_type'      => 'gyan_contact_sub',
        'post_status'    => 'publish',
        'posts_per_page' => 50,
        'orderby'        => 'date',
        'order'          => 'DESC',
    );

    if ( in_array( $current_tab, array( 'unread', 'read', 'replied' ), true ) ) {
        $query_args['meta_query'] = array(
            array(
                'key'   => '_status',
                'value' => $current_tab,
            ),
        );
    }

    if ( ! empty( $search_term ) ) {
        $query_args['s'] = $search_term;
    }

    $submissions = get_posts( $query_args );
    $view_sub_id = isset( $_GET['view'] ) ? (int) $_GET['view'] : 0;
    ?>
    <style>
        .gyan-badge-status {
            display: inline-block;
            padding: 3px 8px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-radius: 3px;
        }
        .gyan-badge-unread {
            background: #fff8e5;
            color: #8c5b00;
            border: 1px solid #ffd566;
        }
        .gyan-badge-read {
            background: #f0f0f1;
            color: #50575e;
            border: 1px solid #dcdcde;
        }
        .gyan-badge-replied {
            background: #eef9ee;
            color: #1e4620;
            border: 1px solid #b7ebb7;
        }
        .gyan-modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.65);
            z-index: 100000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .gyan-modal-card {
            background: #fff;
            max-width: 680px;
            width: 100%;
            border-radius: 6px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }
        .gyan-modal-header {
            padding: 16px 24px;
            background: #111318;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .gyan-modal-body {
            padding: 24px;
            max-height: 70vh;
            overflow-y: auto;
        }
        .gyan-detail-row {
            margin-bottom: 14px;
            padding-bottom: 12px;
            border-bottom: 1px solid #f0f0f1;
            display: flex;
            gap: 16px;
        }
        .gyan-detail-lbl {
            width: 130px;
            font-weight: 700;
            color: #50575e;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            flex-shrink: 0;
        }
        .gyan-detail-val {
            flex: 1;
            font-size: 14px;
            color: #1d2327;
            word-break: break-word;
        }
        .gyan-modal-footer {
            padding: 14px 24px;
            background: #f6f7f7;
            border-top: 1px solid #dcdcde;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
    </style>

    <div class="wrap">
        <h1 class="wp-heading-inline">
            <span class="dashicons dashicons-email-alt" style="font-size: 28px; width: 28px; height: 28px; vertical-align: middle; margin-right: 6px; color: #c9924a;"></span>
            <?php _e( 'Contact Submissions', 'gyan-cineart-core' ); ?>
        </h1>

        <!-- Filter Tabs -->
        <ul class="subsubsub" style="margin: 12px 0 16px;">
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-submissions' ); ?>" class="<?php echo 'all' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'All <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['all'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-submissions&status=unread' ); ?>" class="<?php echo 'unread' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Unread <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['unread'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-submissions&status=read' ); ?>" class="<?php echo 'read' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Read <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['read'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-submissions&status=replied' ); ?>" class="<?php echo 'replied' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Replied <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['replied'] ); ?>
                </a>
            </li>
        </ul>

        <!-- Search Box -->
        <form method="get" action="<?php echo admin_url( 'admin.php' ); ?>" style="float: right; margin-bottom: 12px;">
            <input type="hidden" name="page" value="gyan-contact-submissions" />
            <?php if ( 'all' !== $current_tab ) : ?>
                <input type="hidden" name="status" value="<?php echo esc_attr( $current_tab ); ?>" />
            <?php endif; ?>
            <input type="search" name="s" value="<?php echo esc_attr( $search_term ); ?>" placeholder="<?php esc_attr_e( 'Search inquiries...', 'gyan-cineart-core' ); ?>" />
            <input type="submit" class="button" value="<?php esc_attr_e( 'Search', 'gyan-cineart-core' ); ?>" />
        </form>

        <div class="clear"></div>

        <!-- Submissions Table -->
        <table class="wp-list-table widefat fixed striped posts">
            <thead>
                <tr>
                    <th style="width: 105px;"><?php _e( 'Status', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 170px;"><?php _e( 'Sender', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 220px;"><?php _e( 'Email / Phone', 'gyan-cineart-core' ); ?></th>
                    <th><?php _e( 'Subject &amp; Message Preview', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 140px;"><?php _e( 'Date', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 170px; text-align: right;"><?php _e( 'Actions', 'gyan-cineart-core' ); ?></th>
                </tr>
            </thead>
            <tbody>
                <?php if ( empty( $submissions ) ) : ?>
                    <tr>
                        <td colspan="6" style="padding: 24px; text-align: center; color: #646970;">
                            <?php _e( 'No contact submissions found.', 'gyan-cineart-core' ); ?>
                        </td>
                    </tr>
                <?php else : ?>
                    <?php foreach ( $submissions as $sub ) : 
                        $sid = $sub->ID;
                        $s_name = get_post_meta( $sid, '_sender_name', true );
                        $s_email = get_post_meta( $sid, '_sender_email', true );
                        $s_phone = get_post_meta( $sid, '_sender_phone', true );
                        $s_subject = get_post_meta( $sid, '_subject', true );
                        $s_message = get_post_meta( $sid, '_message', true );
                        $s_status = get_post_meta( $sid, '_status', true );
                        if ( empty( $s_status ) ) $s_status = 'unread';

                        $badge_class = 'gyan-badge-unread';
                        if ( 'read' === $s_status ) $badge_class = 'gyan-badge-read';
                        if ( 'replied' === $s_status ) $badge_class = 'gyan-badge-replied';

                        $view_url = add_query_arg( array( 'view' => $sid ), admin_url( 'admin.php?page=gyan-contact-submissions' ) );
                        $mark_read_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-submissions&action=mark_read&sub_id=' . $sid ), 'gyan_sub_action_' . $sid );
                        $mark_unread_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-submissions&action=mark_unread&sub_id=' . $sid ), 'gyan_sub_action_' . $sid );
                        $mark_replied_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-submissions&action=mark_replied&sub_id=' . $sid ), 'gyan_sub_action_' . $sid );
                        $delete_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-submissions&action=delete&sub_id=' . $sid ), 'gyan_sub_action_' . $sid );
                    ?>
                        <tr style="<?php echo 'unread' === $s_status ? 'font-weight: 600; background: #fffcf5;' : ''; ?>">
                            <td>
                                <span class="gyan-badge-status <?php echo esc_attr( $badge_class ); ?>">
                                    <?php echo esc_html( $s_status ); ?>
                                </span>
                            </td>
                            <td>
                                <strong><a href="<?php echo esc_url( $view_url ); ?>" style="color: inherit;"><?php echo esc_html( $s_name ); ?></a></strong>
                            </td>
                            <td>
                                <a href="mailto:<?php echo esc_attr( $s_email ); ?>"><?php echo esc_html( $s_email ); ?></a>
                                <?php if ( ! empty( $s_phone ) ) : ?>
                                    <div style="font-size: 12px; color: #646970; margin-top: 2px;">
                                        📞 <?php echo esc_html( $s_phone ); ?>
                                    </div>
                                <?php endif; ?>
                            </td>
                            <td>
                                <strong><?php echo esc_html( $s_subject ); ?></strong> — 
                                <span style="color: #646970; font-weight: normal;">
                                    <?php echo esc_html( wp_trim_words( $s_message, 14, '...' ) ); ?>
                                </span>
                            </td>
                            <td style="color: #646970; font-size: 12px;">
                                <?php echo esc_html( get_the_date( 'M j, Y — g:i a', $sub ) ); ?>
                            </td>
                            <td style="text-align: right;">
                                <a href="<?php echo esc_url( $view_url ); ?>" class="button button-small"><?php _e( 'View', 'gyan-cineart-core' ); ?></a>
                                <?php if ( 'unread' === $s_status ) : ?>
                                    <a href="<?php echo esc_url( $mark_read_url ); ?>" class="button button-small" title="<?php esc_attr_e( 'Mark as Read', 'gyan-cineart-core' ); ?>">✓</a>
                                <?php else : ?>
                                    <a href="<?php echo esc_url( $mark_unread_url ); ?>" class="button button-small" title="<?php esc_attr_e( 'Mark as Unread', 'gyan-cineart-core' ); ?>">✉</a>
                                <?php endif; ?>
                                <a href="<?php echo esc_url( $delete_url ); ?>" class="button button-small button-link-delete" onclick="return confirm('Permanently delete this submission?');" title="<?php esc_attr_e( 'Delete', 'gyan-cineart-core' ); ?>">✕</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>

    <!-- Modal Detail View -->
    <?php if ( $view_sub_id > 0 ) : 
        $view_post = get_post( $view_sub_id );
        if ( $view_post && 'gyan_contact_sub' === $view_post->post_type ) :
            // Auto mark as read on opening if unread
            if ( 'unread' === get_post_meta( $view_sub_id, '_status', true ) ) {
                update_post_meta( $view_sub_id, '_status', 'read' );
            }
            $v_name = get_post_meta( $view_sub_id, '_sender_name', true );
            $v_email = get_post_meta( $view_sub_id, '_sender_email', true );
            $v_phone = get_post_meta( $view_sub_id, '_sender_phone', true );
            $v_subject = get_post_meta( $view_sub_id, '_subject', true );
            $v_message = get_post_meta( $view_sub_id, '_message', true );
            $v_status = get_post_meta( $view_sub_id, '_status', true );
            $v_ip = get_post_meta( $view_sub_id, '_ip', true );

            $reply_mailto = 'mailto:' . esc_attr( $v_email ) . '?subject=' . rawurlencode( 'Re: ' . $v_subject );
            $close_url = remove_query_arg( 'view' );
            $mark_replied_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-submissions&action=mark_replied&sub_id=' . $view_sub_id ), 'gyan_sub_action_' . $view_sub_id );
    ?>
        <div class="gyan-modal-overlay">
            <div class="gyan-modal-card">
                <div class="gyan-modal-header">
                    <h3 style="margin: 0; color: #fff; font-size: 16px;">
                        <?php _e( 'Inquiry Details', 'gyan-cineart-core' ); ?> — <?php echo esc_html( $v_subject ); ?>
                    </h3>
                    <a href="<?php echo esc_url( $close_url ); ?>" style="color: #bbb; text-decoration: none; font-size: 20px;">✕</a>
                </div>

                <div class="gyan-modal-body">
                    <div class="gyan-detail-row">
                        <div class="gyan-detail-lbl"><?php _e( 'From', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-detail-val">
                            <strong><?php echo esc_html( $v_name ); ?></strong>
                        </div>
                    </div>
                    <div class="gyan-detail-row">
                        <div class="gyan-detail-lbl"><?php _e( 'Email', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-detail-val">
                            <a href="<?php echo $reply_mailto; ?>"><?php echo esc_html( $v_email ); ?></a>
                            <button type="button" class="button button-small" onclick="navigator.clipboard.writeText('<?php echo esc_js( $v_email ); ?>'); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy', 1500);" style="margin-left: 8px;">Copy</button>
                        </div>
                    </div>
                    <?php if ( ! empty( $v_phone ) ) : ?>
                        <div class="gyan-detail-row">
                            <div class="gyan-detail-lbl"><?php _e( 'Phone', 'gyan-cineart-core' ); ?></div>
                            <div class="gyan-detail-val">
                                <a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $v_phone ) ); ?>"><?php echo esc_html( $v_phone ); ?></a>
                            </div>
                        </div>
                    <?php endif; ?>
                    <div class="gyan-detail-row">
                        <div class="gyan-detail-lbl"><?php _e( 'Date Received', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-detail-val">
                            <?php echo esc_html( get_the_date( 'l, F j, Y — g:i a', $view_post ) ); ?>
                            <?php if ( $v_ip ) : ?>
                                <span style="color: #888; font-size: 12px; margin-left: 8px;">(IP: <?php echo esc_html( $v_ip ); ?>)</span>
                            <?php endif; ?>
                        </div>
                    </div>
                    <div class="gyan-detail-row">
                        <div class="gyan-detail-lbl"><?php _e( 'Subject', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-detail-val">
                            <strong><?php echo esc_html( $v_subject ); ?></strong>
                        </div>
                    </div>
                    <div class="gyan-detail-row" style="border-bottom: none;">
                        <div class="gyan-detail-lbl"><?php _e( 'Message', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-detail-val" style="background: #fcfcfc; border: 1px solid #e2e4e7; border-radius: 4px; padding: 14px; white-space: pre-wrap; line-height: 1.6;">
<?php echo esc_html( $v_message ); ?>
                        </div>
                    </div>
                </div>

                <div class="gyan-modal-footer">
                    <div>
                        <a href="<?php echo $reply_mailto; ?>" class="button button-primary">
                            <span class="dashicons dashicons-email" style="vertical-align: text-top; margin-right: 2px;"></span>
                            <?php _e( 'Reply via Email', 'gyan-cineart-core' ); ?>
                        </a>
                        <a href="<?php echo esc_url( $mark_replied_url ); ?>" class="button button-secondary" style="margin-left: 6px;">
                            <?php _e( 'Mark as Replied', 'gyan-cineart-core' ); ?>
                        </a>
                    </div>
                    <a href="<?php echo esc_url( $close_url ); ?>" class="button"><?php _e( 'Close', 'gyan-cineart-core' ); ?></a>
                </div>
            </div>
        </div>
    <?php endif; endif; ?>
    <?php
}

/**
 * Register Public REST API Endpoint for Contact Form Submissions
 */
function gyan_register_contact_rest_routes() {
    register_rest_route( 'gyan-cineart/v1', '/contact', array(
        'methods'             => WP_REST_Server::CREATABLE,
        'callback'            => 'gyan_handle_contact_submission',
        'permission_callback' => '__return_true', // Public submission endpoint
    ) );

    // Disallow public GET to prevent reading submissions
    register_rest_route( 'gyan-cineart/v1', '/contact', array(
        'methods'             => WP_REST_Server::READABLE,
        'callback'            => function() {
            return new WP_Error( 'forbidden', 'Listing submissions is restricted to administrators.', array( 'status' => 403 ) );
        },
        'permission_callback' => function() {
            return current_user_can( 'manage_options' );
        },
    ) );
}
add_action( 'rest_api_init', 'gyan_register_contact_rest_routes' );

/**
 * Handle Contact Submission Handler
 */
function gyan_handle_contact_submission( WP_REST_Request $request ) {
    $params = $request->get_json_params();
    if ( empty( $params ) ) {
        $params = $request->get_body_params();
    }

    // 1. Spam Prevention: Honeypot check
    // If the hidden 'website_url' or '_hp_bio' field is filled, silently ignore bot submission
    if ( ! empty( $params['website_url'] ) || ! empty( $params['_hp_company'] ) ) {
        // Return 200 OK so bots think submission was successful
        return rest_ensure_response( array(
            'success' => true,
            'message' => 'Thank you for your message.',
        ) );
    }

    // 2. Client IP & Rate Limiting (Max 5 submissions per 10 minutes per IP)
    $ip = sanitize_text_field( $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0' );
    if ( strpos( $ip, ',' ) !== false ) {
        $parts = explode( ',', $ip );
        $ip = trim( $parts[0] );
    }

    $rate_key = 'gyan_rate_' . md5( $ip );
    $attempts = (int) get_transient( $rate_key );
    if ( $attempts >= 5 ) {
        return new WP_Error( 'rate_limit_exceeded', __( 'Too many submissions from this connection. Please wait a few minutes before trying again.', 'gyan-cineart-core' ), array( 'status' => 429 ) );
    }

    // 3. Validation
    $name = sanitize_text_field( trim( $params['name'] ?? '' ) );
    $email = sanitize_email( trim( $params['email'] ?? '' ) );
    $phone = sanitize_text_field( trim( $params['phone'] ?? '' ) );
    $subject = sanitize_text_field( trim( $params['subject'] ?? 'Direct Inquiry' ) );
    $message = sanitize_textarea_field( trim( $params['message'] ?? '' ) );

    if ( empty( $name ) ) {
        return new WP_Error( 'missing_name', __( 'Please provide your name.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    if ( empty( $email ) || ! is_email( $email ) ) {
        return new WP_Error( 'invalid_email', __( 'Please provide a valid email address.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    if ( empty( $message ) ) {
        return new WP_Error( 'missing_message', __( 'Please write your message.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    // 4. Create Contact Submission Post in WordPress
    $post_id = wp_insert_post( array(
        'post_title'   => sprintf( '%s — %s (%s)', $name, $subject, date_i18n( 'M j, Y' ) ),
        'post_type'    => 'gyan_contact_sub',
        'post_status'  => 'publish',
        'post_content' => $message,
    ) );

    if ( is_wp_error( $post_id ) ) {
        return new WP_Error( 'save_failed', __( 'Could not save your message. Please try again.', 'gyan-cineart-core' ), array( 'status' => 500 ) );
    }

    // Save metadata
    update_post_meta( $post_id, '_sender_name', $name );
    update_post_meta( $post_id, '_sender_email', $email );
    update_post_meta( $post_id, '_sender_phone', $phone );
    update_post_meta( $post_id, '_subject', $subject );
    update_post_meta( $post_id, '_message', $message );
    update_post_meta( $post_id, '_status', 'unread' );
    update_post_meta( $post_id, '_ip', $ip );
    update_post_meta( $post_id, '_user_agent', sanitize_text_field( $_SERVER['HTTP_USER_AGENT'] ?? '' ) );

    // Increment rate limit counter (10 minutes expiry)
    set_transient( $rate_key, $attempts + 1, 600 );

    // 5. Send notification email to Administrator
    $admin_email = get_option( 'admin_email' );
    $site_name = get_bloginfo( 'name' );
    $mail_subject = sprintf( '[%s] New Inquiry: %s (%s)', $site_name, $subject, $name );
    $mail_body = "A new message was submitted through the Gyan CineArt website contact form:\n\n"
        . "Name:    {$name}\n"
        . "Email:   {$email}\n"
        . "Phone:   " . ( $phone ? $phone : 'Not provided' ) . "\n"
        . "Subject: {$subject}\n\n"
        . "Message:\n{$message}\n\n"
        . "---\n"
        . "View in WordPress Admin: " . admin_url( 'admin.php?page=gyan-contact-submissions&view=' . $post_id ) . "\n";

    $mail_headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'Reply-To: ' . $name . ' <' . $email . '>',
    );

    // Send email without blocking success if mail server is unconfigured
    @wp_mail( $admin_email, $mail_subject, $mail_body, $mail_headers );

    return rest_ensure_response( array(
        'success' => true,
        'message' => 'Thank you for reaching out. Our team will get back to you within 24 hours.',
        'id'      => $post_id,
    ) );
}
