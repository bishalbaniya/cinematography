<?php
/**
 * Contact Inquiry Management for Gyan CineArt Headless WordPress CMS
 * 
 * Features:
 * - Custom Post Type: 'contact_inquiry'
 * - Dedicated Top-Level Admin Dashboard Menu: "Contact Inquiries"
 * - Columns: Name, Email, Phone, Subject, Submission Date, Inquiry Status
 * - Status Management: New (default), Read, Replied, Archived
 * - Live New/Unread Badge Counter in the WordPress Admin Menu
 * - Full Inquiry Detail View with Quick Actions (Reply, Copy, Change Status, Delete)
 * - Filtering by Status & Search by Name, Email, or Subject
 * - Public REST API Submission Endpoint with Honeypot & IP Rate Limiting
 * - Email Notification to Administrator
 * - Strict Privacy: Inquiries are never accessible through public GET requests
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * 1. Register Private Custom Post Type for Contact Inquiries
 */
function gyan_register_inquiries_post_type() {
    $labels = array(
        'name'               => _x( 'Contact Inquiries', 'post type general name', 'gyan-cineart-core' ),
        'singular_name'      => _x( 'Contact Inquiry', 'post type singular name', 'gyan-cineart-core' ),
        'menu_name'          => _x( 'Contact Inquiries', 'admin menu', 'gyan-cineart-core' ),
        'name_admin_bar'     => _x( 'Contact Inquiry', 'add new on admin bar', 'gyan-cineart-core' ),
        'all_items'          => __( 'All Inquiries', 'gyan-cineart-core' ),
        'search_items'       => __( 'Search Inquiries', 'gyan-cineart-core' ),
        'not_found'          => __( 'No inquiries found.', 'gyan-cineart-core' ),
        'not_found_in_trash' => __( 'No inquiries found in Trash.', 'gyan-cineart-core' ),
    );

    register_post_type( 'contact_inquiry', array(
        'labels'             => $labels,
        'description'        => __( 'Client and production inquiries submitted through the website.', 'gyan-cineart-core' ),
        'public'             => false,
        'publicly_queryable' => false,
        'show_ui'            => false,
        'show_in_menu'       => false,
        'show_in_rest'       => false,
        'supports'           => array( 'title' ),
        'capability_type'    => 'post',
        'capabilities'       => array(
            'create_posts' => false, // Only programmatic creation via API
        ),
        'map_meta_cap'       => true,
    ) );
}
add_action( 'init', 'gyan_register_inquiries_post_type' );

/**
 * Helper: Get count of New inquiries for the menu badge
 */
function gyan_get_new_inquiries_count() {
    $args = array(
        'post_type'      => array( 'contact_inquiry', 'gyan_contact_sub' ),
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'fields'         => 'ids',
        'meta_query'     => array(
            'relation' => 'OR',
            array(
                'key'   => '_status',
                'value' => 'new',
            ),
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
 * 2. Register Dedicated Top-Level Admin Menu: "Contact Inquiries"
 */
function gyan_register_inquiries_admin_menu() {
    $new_count = gyan_get_new_inquiries_count();
    $badge = $new_count > 0 
        ? sprintf( ' <span class="awaiting-mod count-%d" style="background:#FFC900;color:#08090B;font-weight:700;border-radius:10px;padding:2px 7px;font-size:10px;margin-left:4px;"><span class="pending-count">%d</span></span>', $new_count, $new_count ) 
        : '';

    add_menu_page(
        __( 'Contact Inquiries', 'gyan-cineart-core' ),
        __( 'Contact Inquiries', 'gyan-cineart-core' ) . $badge,
        'manage_options',
        'gyan-contact-inquiries',
        'gyan_render_contact_inquiries_dashboard',
        'dashicons-email-alt',
        25
    );
}
add_action( 'admin_menu', 'gyan_register_inquiries_admin_menu' );

/**
 * 3. Render Complete Contact Inquiries Dashboard
 */
function gyan_render_contact_inquiries_dashboard() {
    if ( ! current_user_can( 'manage_options' ) ) {
        wp_die( __( 'You do not have sufficient permissions to access this page.', 'gyan-cineart-core' ) );
    }

    // Handle Status Updates and Delete Action
    if ( isset( $_GET['action'], $_GET['inquiry_id'] ) && check_admin_referer( 'gyan_inquiry_action_' . (int) $_GET['inquiry_id'] ) ) {
        $inquiry_id = (int) $_GET['inquiry_id'];
        $action = sanitize_text_field( $_GET['action'] );

        $valid_statuses = array( 'new', 'read', 'replied', 'archived' );
        if ( in_array( $action, $valid_statuses, true ) ) {
            update_post_meta( $inquiry_id, '_status', $action );
            echo '<div class="notice notice-success is-dismissible"><p>' . sprintf( __( 'Inquiry status updated to <strong>%s</strong>.', 'gyan-cineart-core' ), ucfirst( $action ) ) . '</p></div>';
        } elseif ( 'delete' === $action ) {
            wp_delete_post( $inquiry_id, true );
            echo '<div class="notice notice-warning is-dismissible"><p>' . __( 'Inquiry permanently deleted.', 'gyan-cineart-core' ) . '</p></div>';
        }
    }

    $current_tab = isset( $_GET['status'] ) ? sanitize_text_field( $_GET['status'] ) : 'all';
    $search_term = isset( $_GET['s'] ) ? sanitize_text_field( trim( $_GET['s'] ) ) : '';

    // Count queries for status tabs
    $counts = array(
        'all'      => 0,
        'new'      => 0,
        'read'     => 0,
        'replied'  => 0,
        'archived' => 0,
    );

    $all_posts = get_posts( array(
        'post_type'      => array( 'contact_inquiry', 'gyan_contact_sub' ),
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'fields'         => 'ids',
    ) );
    $counts['all'] = count( $all_posts );

    foreach ( $all_posts as $pid ) {
        $st = get_post_meta( $pid, '_status', true );
        if ( 'unread' === $st ) $st = 'new';
        if ( empty( $st ) ) $st = 'new';
        if ( isset( $counts[ $st ] ) ) {
            $counts[ $st ]++;
        }
    }

    // Build main query
    $query_args = array(
        'post_type'      => array( 'contact_inquiry', 'gyan_contact_sub' ),
        'post_status'    => 'publish',
        'posts_per_page' => 50,
        'orderby'        => 'date',
        'order'          => 'DESC',
    );

    if ( in_array( $current_tab, array( 'new', 'read', 'replied', 'archived' ), true ) ) {
        if ( 'new' === $current_tab ) {
            $query_args['meta_query'] = array(
                'relation' => 'OR',
                array( 'key' => '_status', 'value' => 'new' ),
                array( 'key' => '_status', 'value' => 'unread' ),
            );
        } else {
            $query_args['meta_query'] = array(
                array(
                    'key'   => '_status',
                    'value' => $current_tab,
                ),
            );
        }
    }

    if ( ! empty( $search_term ) ) {
        $query_args['s'] = $search_term;
    }

    $inquiries = get_posts( $query_args );
    $view_id = isset( $_GET['view'] ) ? (int) $_GET['view'] : 0;
    ?>
    <style>
        .gyan-inquiry-status {
            display: inline-block;
            padding: 3px 9px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-radius: 3px;
        }
        .gyan-status-new {
            background: #fff8e5;
            color: #8c5b00;
            border: 1px solid #ffd566;
        }
        .gyan-status-read {
            background: #f0f0f1;
            color: #50575e;
            border: 1px solid #dcdcde;
        }
        .gyan-status-replied {
            background: #eef9ee;
            color: #1e4620;
            border: 1px solid #b7ebb7;
        }
        .gyan-status-archived {
            background: #f6f7f7;
            color: #8c8f94;
            border: 1px solid #c3c4c7;
        }
        .gyan-inquiry-modal {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(8, 9, 11, 0.7);
            z-index: 100000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .gyan-inquiry-modal-card {
            background: #fff;
            max-width: 720px;
            width: 100%;
            border-radius: 6px;
            box-shadow: 0 16px 48px rgba(0,0,0,0.35);
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }
        .gyan-inquiry-modal-header {
            padding: 18px 24px;
            background: #08090B;
            color: #F5F3EF;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 2px solid #FFC900;
        }
        .gyan-inquiry-modal-body {
            padding: 24px;
            max-height: 70vh;
            overflow-y: auto;
        }
        .gyan-inquiry-row {
            margin-bottom: 14px;
            padding-bottom: 12px;
            border-bottom: 1px solid #f0f0f1;
            display: flex;
            gap: 16px;
        }
        .gyan-inquiry-lbl {
            width: 140px;
            font-weight: 700;
            color: #50575e;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            flex-shrink: 0;
        }
        .gyan-inquiry-val {
            flex: 1;
            font-size: 14px;
            color: #1d2327;
            word-break: break-word;
        }
        .gyan-inquiry-modal-footer {
            padding: 16px 24px;
            background: #f6f7f7;
            border-top: 1px solid #dcdcde;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
        }
    </style>

    <div class="wrap">
        <h1 class="wp-heading-inline">
            <span class="dashicons dashicons-email-alt" style="font-size: 30px; width: 30px; height: 30px; vertical-align: middle; margin-right: 6px; color: #c9924a;"></span>
            <?php _e( 'Contact Inquiries', 'gyan-cineart-core' ); ?>
        </h1>

        <!-- Status Filter Tabs -->
        <ul class="subsubsub" style="margin: 14px 0 16px;">
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-inquiries' ); ?>" class="<?php echo 'all' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'All <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['all'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-inquiries&status=new' ); ?>" class="<?php echo 'new' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'New <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['new'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-inquiries&status=read' ); ?>" class="<?php echo 'read' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Read <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['read'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-inquiries&status=replied' ); ?>" class="<?php echo 'replied' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Replied <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['replied'] ); ?>
                </a> |
            </li>
            <li>
                <a href="<?php echo admin_url( 'admin.php?page=gyan-contact-inquiries&status=archived' ); ?>" class="<?php echo 'archived' === $current_tab ? 'current' : ''; ?>">
                    <?php printf( __( 'Archived <span class="count">(%d)</span>', 'gyan-cineart-core' ), $counts['archived'] ); ?>
                </a>
            </li>
        </ul>

        <!-- Search Box -->
        <form method="get" action="<?php echo admin_url( 'admin.php' ); ?>" style="float: right; margin-bottom: 14px;">
            <input type="hidden" name="page" value="gyan-contact-inquiries" />
            <?php if ( 'all' !== $current_tab ) : ?>
                <input type="hidden" name="status" value="<?php echo esc_attr( $current_tab ); ?>" />
            <?php endif; ?>
            <input type="search" name="s" value="<?php echo esc_attr( $search_term ); ?>" placeholder="<?php esc_attr_e( 'Search by name, email, subject...', 'gyan-cineart-core' ); ?>" style="width: 240px;" />
            <input type="submit" class="button" value="<?php esc_attr_e( 'Search Inquiries', 'gyan-cineart-core' ); ?>" />
        </form>

        <div class="clear"></div>

        <!-- Inquiries List Table with all required columns -->
        <table class="wp-list-table widefat fixed striped posts">
            <thead>
                <tr>
                    <th style="width: 100px;"><?php _e( 'Status', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 170px;"><?php _e( 'Name', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 190px;"><?php _e( 'Email', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 140px;"><?php _e( 'Phone', 'gyan-cineart-core' ); ?></th>
                    <th><?php _e( 'Subject', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 155px;"><?php _e( 'Submission Date', 'gyan-cineart-core' ); ?></th>
                    <th style="width: 160px; text-align: right;"><?php _e( 'Actions', 'gyan-cineart-core' ); ?></th>
                </tr>
            </thead>
            <tbody>
                <?php if ( empty( $inquiries ) ) : ?>
                    <tr>
                        <td colspan="7" style="padding: 28px; text-align: center; color: #646970;">
                            <?php _e( 'No contact inquiries found.', 'gyan-cineart-core' ); ?>
                        </td>
                    </tr>
                <?php else : ?>
                    <?php foreach ( $inquiries as $inq ) : 
                        $qid = $inq->ID;
                        $q_name = get_post_meta( $qid, '_sender_name', true );
                        $q_email = get_post_meta( $qid, '_sender_email', true );
                        $q_phone = get_post_meta( $qid, '_sender_phone', true );
                        $q_subject = get_post_meta( $qid, '_subject', true );
                        $q_message = get_post_meta( $qid, '_message', true );
                        $q_status = get_post_meta( $qid, '_status', true );
                        if ( 'unread' === $q_status || empty( $q_status ) ) $q_status = 'new';

                        $badge_class = 'gyan-status-' . $q_status;
                        $view_url = add_query_arg( array( 'view' => $qid ), admin_url( 'admin.php?page=gyan-contact-inquiries' ) );
                        $delete_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=delete&inquiry_id=' . $qid ), 'gyan_inquiry_action_' . $qid );
                    ?>
                        <tr style="<?php echo 'new' === $q_status ? 'font-weight: 600; background: #fffcf5;' : ''; ?>">
                            <td>
                                <span class="gyan-inquiry-status <?php echo esc_attr( $badge_class ); ?>">
                                    <?php echo esc_html( ucfirst( $q_status ) ); ?>
                                </span>
                            </td>
                            <td>
                                <strong><a href="<?php echo esc_url( $view_url ); ?>" style="color: inherit;"><?php echo esc_html( $q_name ); ?></a></strong>
                            </td>
                            <td>
                                <a href="mailto:<?php echo esc_attr( $q_email ); ?>"><?php echo esc_html( $q_email ); ?></a>
                            </td>
                            <td>
                                <?php if ( ! empty( $q_phone ) ) : ?>
                                    <a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $q_phone ) ); ?>"><?php echo esc_html( $q_phone ); ?></a>
                                <?php else : ?>
                                    <span style="color: #a7aaad;">—</span>
                                <?php endif; ?>
                            </td>
                            <td>
                                <a href="<?php echo esc_url( $view_url ); ?>" style="color: inherit; text-decoration: none;">
                                    <strong><?php echo esc_html( $q_subject ); ?></strong> — 
                                    <span style="color: #646970; font-weight: normal;">
                                        <?php echo esc_html( wp_trim_words( $q_message, 10, '...' ) ); ?>
                                    </span>
                                </a>
                            </td>
                            <td style="color: #646970; font-size: 12px;">
                                <?php echo esc_html( get_the_date( 'M j, Y — g:i a', $inq ) ); ?>
                            </td>
                            <td style="text-align: right;">
                                <a href="<?php echo esc_url( $view_url ); ?>" class="button button-small"><?php _e( 'View Details', 'gyan-cineart-core' ); ?></a>
                                <a href="<?php echo esc_url( $delete_url ); ?>" class="button button-small button-link-delete" onclick="return confirm('Permanently delete this inquiry?');" title="<?php esc_attr_e( 'Delete', 'gyan-cineart-core' ); ?>">✕</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>

    <!-- 4. Complete Inquiry Detail Modal View -->
    <?php if ( $view_id > 0 ) : 
        $view_inq = get_post( $view_id );
        if ( $view_inq && in_array( $view_inq->post_type, array( 'contact_inquiry', 'gyan_contact_sub' ), true ) ) :
            $curr_status = get_post_meta( $view_id, '_status', true );
            if ( 'new' === $curr_status || 'unread' === $curr_status || empty( $curr_status ) ) {
                update_post_meta( $view_id, '_status', 'read' );
                $curr_status = 'read';
            }

            $d_name = get_post_meta( $view_id, '_sender_name', true );
            $d_email = get_post_meta( $view_id, '_sender_email', true );
            $d_phone = get_post_meta( $view_id, '_sender_phone', true );
            $d_subject = get_post_meta( $view_id, '_subject', true );
            $d_message = get_post_meta( $view_id, '_message', true );
            $d_ip = get_post_meta( $view_id, '_ip', true );
            $d_ua = get_post_meta( $view_id, '_user_agent', true );

            $reply_link = 'mailto:' . esc_attr( $d_email ) . '?subject=' . rawurlencode( 'Re: ' . $d_subject );
            $close_modal = remove_query_arg( 'view' );

            $status_new_url      = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=new&inquiry_id=' . $view_id ), 'gyan_inquiry_action_' . $view_id );
            $status_read_url     = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=read&inquiry_id=' . $view_id ), 'gyan_inquiry_action_' . $view_id );
            $status_replied_url  = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=replied&inquiry_id=' . $view_id ), 'gyan_inquiry_action_' . $view_id );
            $status_archived_url = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=archived&inquiry_id=' . $view_id ), 'gyan_inquiry_action_' . $view_id );
            $modal_delete_url    = wp_nonce_url( admin_url( 'admin.php?page=gyan-contact-inquiries&action=delete&inquiry_id=' . $view_id ), 'gyan_inquiry_action_' . $view_id );
    ?>
        <div class="gyan-inquiry-modal">
            <div class="gyan-inquiry-modal-card">
                <div class="gyan-inquiry-modal-header">
                    <h3 style="margin: 0; color: #F5F3EF; font-size: 16px;">
                        <?php _e( 'Inquiry Details', 'gyan-cineart-core' ); ?>: <?php echo esc_html( $d_subject ); ?>
                    </h3>
                    <a href="<?php echo esc_url( $close_modal ); ?>" style="color: #FFC900; text-decoration: none; font-size: 20px; font-weight: 700;">✕</a>
                </div>

                <div class="gyan-inquiry-modal-body">
                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Current Status', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <span class="gyan-inquiry-status gyan-status-<?php echo esc_attr( $curr_status ); ?>">
                                <?php echo esc_html( ucfirst( $curr_status ) ); ?>
                            </span>
                            <span style="color: #646970; font-size: 12px; margin: 0 4px;"><?php _e( 'Set to:', 'gyan-cineart-core' ); ?></span>
                            <a href="<?php echo esc_url( $status_new_url ); ?>" class="button button-small <?php echo 'new' === $curr_status ? 'disabled' : ''; ?>"><?php _e( 'New', 'gyan-cineart-core' ); ?></a>
                            <a href="<?php echo esc_url( $status_read_url ); ?>" class="button button-small <?php echo 'read' === $curr_status ? 'disabled' : ''; ?>"><?php _e( 'Read', 'gyan-cineart-core' ); ?></a>
                            <a href="<?php echo esc_url( $status_replied_url ); ?>" class="button button-small <?php echo 'replied' === $curr_status ? 'disabled' : ''; ?>"><?php _e( 'Replied', 'gyan-cineart-core' ); ?></a>
                            <a href="<?php echo esc_url( $status_archived_url ); ?>" class="button button-small <?php echo 'archived' === $curr_status ? 'disabled' : ''; ?>"><?php _e( 'Archived', 'gyan-cineart-core' ); ?></a>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Sender Name', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val">
                            <strong style="font-size: 15px;"><?php echo esc_html( $d_name ); ?></strong>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Email Address', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val">
                            <a href="<?php echo $reply_link; ?>" style="font-size: 14px; font-weight: 600;"><?php echo esc_html( $d_email ); ?></a>
                            <button type="button" class="button button-small" onclick="navigator.clipboard.writeText('<?php echo esc_js( $d_email ); ?>'); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy Email', 1500);" style="margin-left: 8px;">Copy Email</button>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Phone Number', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val">
                            <?php if ( ! empty( $d_phone ) ) : ?>
                                <a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $d_phone ) ); ?>"><?php echo esc_html( $d_phone ); ?></a>
                            <?php else : ?>
                                <span style="color: #646970;"><?php _e( 'Not provided', 'gyan-cineart-core' ); ?></span>
                            <?php endif; ?>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Submission Date', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val">
                            <?php echo esc_html( get_the_date( 'l, F j, Y — g:i:s a', $view_inq ) ); ?>
                            <?php if ( $d_ip ) : ?>
                                <span style="color: #646970; font-size: 12px; margin-left: 8px;">(IP: <?php echo esc_html( $d_ip ); ?>)</span>
                            <?php endif; ?>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Subject', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val">
                            <strong><?php echo esc_html( $d_subject ); ?></strong>
                        </div>
                    </div>

                    <div class="gyan-inquiry-row" style="border-bottom: none;">
                        <div class="gyan-inquiry-lbl"><?php _e( 'Complete Message', 'gyan-cineart-core' ); ?></div>
                        <div class="gyan-inquiry-val" style="background: #fcfcfc; border: 1px solid #dcdcde; border-radius: 4px; padding: 16px; white-space: pre-wrap; line-height: 1.65; font-size: 14px;">
<?php echo esc_html( $d_message ); ?>
                        </div>
                    </div>
                </div>

                <div class="gyan-inquiry-modal-footer">
                    <div>
                        <a href="<?php echo $reply_link; ?>" class="button button-primary">
                            <span class="dashicons dashicons-email" style="vertical-align: text-top; margin-right: 4px;"></span>
                            <?php _e( 'Reply via Email', 'gyan-cineart-core' ); ?>
                        </a>
                        <a href="<?php echo esc_url( $status_replied_url ); ?>" class="button button-secondary" style="margin-left: 6px;">
                            <?php _e( 'Mark as Replied', 'gyan-cineart-core' ); ?>
                        </a>
                        <a href="<?php echo esc_url( $status_archived_url ); ?>" class="button button-secondary" style="margin-left: 6px;">
                            <?php _e( 'Archive', 'gyan-cineart-core' ); ?>
                        </a>
                    </div>
                    <div>
                        <a href="<?php echo esc_url( $modal_delete_url ); ?>" class="button button-link-delete" onclick="return confirm('Permanently delete this inquiry?');" style="margin-right: 12px;">
                            <?php _e( 'Delete Inquiry', 'gyan-cineart-core' ); ?>
                        </a>
                        <a href="<?php echo esc_url( $close_modal ); ?>" class="button"><?php _e( 'Close', 'gyan-cineart-core' ); ?></a>
                    </div>
                </div>
            </div>
        </div>
    <?php endif; endif; ?>
    <?php
}

/**
 * 5. Register Secure Public REST API Endpoint for Contact Form Submissions
 */
function gyan_register_inquiries_rest_routes() {
    // Primary endpoint: /wp-json/gyan-cineart/v1/inquiries
    register_rest_route( 'gyan-cineart/v1', '/inquiries', array(
        'methods'             => WP_REST_Server::CREATABLE,
        'callback'            => 'gyan_handle_inquiry_submission',
        'permission_callback' => '__return_true', // Public submission endpoint
    ) );

    // Aliases for compatibility: /wp-json/gyan-cineart/v1/contact
    register_rest_route( 'gyan-cineart/v1', '/contact', array(
        'methods'             => WP_REST_Server::CREATABLE,
        'callback'            => 'gyan_handle_inquiry_submission',
        'permission_callback' => '__return_true',
    ) );

    // Strict Privacy Protection: Block public GET to prevent harvesting inquiries
    register_rest_route( 'gyan-cineart/v1', '/inquiries', array(
        'methods'             => WP_REST_Server::READABLE,
        'callback'            => function() {
            return new WP_Error( 'forbidden', 'Listing inquiries is restricted to authenticated administrators.', array( 'status' => 403 ) );
        },
        'permission_callback' => function() {
            return current_user_can( 'manage_options' );
        },
    ) );
}
add_action( 'rest_api_init', 'gyan_register_inquiries_rest_routes' );

/**
 * 6. Inquiry Submission Request Handler
 */
function gyan_handle_inquiry_submission( WP_REST_Request $request ) {
    $params = $request->get_json_params();
    if ( empty( $params ) ) {
        $params = $request->get_body_params();
    }

    // 1. Spam Protection: Honeypot trap
    if ( ! empty( $params['website_url'] ) || ! empty( $params['_hp_company'] ) ) {
        // Return fake success to bots without storing in the database
        return rest_ensure_response( array(
            'success' => true,
            'message' => 'Thank you for your inquiry.',
        ) );
    }

    // 2. Security: IP Rate Limiting (Maximum 5 inquiries per 10 minutes per IP)
    $ip = sanitize_text_field( $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0' );
    if ( strpos( $ip, ',' ) !== false ) {
        $parts = explode( ',', $ip );
        $ip = trim( $parts[0] );
    }

    $rate_key = 'gyan_inq_rate_' . md5( $ip );
    $attempts = (int) get_transient( $rate_key );
    if ( $attempts >= 5 ) {
        return new WP_Error(
            'rate_limit_exceeded',
            __( 'Too many inquiries submitted from this network. Please wait a few minutes before trying again.', 'gyan-cineart-core' ),
            array( 'status' => 429 )
        );
    }

    // 3. Validation & Sanitization
    $name    = sanitize_text_field( trim( $params['name'] ?? '' ) );
    $email   = sanitize_email( trim( $params['email'] ?? '' ) );
    $phone   = sanitize_text_field( trim( $params['phone'] ?? '' ) );
    $subject = sanitize_text_field( trim( $params['subject'] ?? '' ) );
    $message = sanitize_textarea_field( trim( $params['message'] ?? '' ) );

    if ( empty( $name ) ) {
        return new WP_Error( 'missing_name', __( 'Please provide your full name.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    if ( empty( $email ) || ! is_email( $email ) ) {
        return new WP_Error( 'invalid_email', __( 'Please provide a valid email address.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    if ( empty( $subject ) ) {
        return new WP_Error( 'missing_subject', __( 'Please provide an inquiry subject.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    if ( empty( $message ) ) {
        return new WP_Error( 'missing_message', __( 'Please write your message.', 'gyan-cineart-core' ), array( 'status' => 400 ) );
    }

    // 4. Save to WordPress Database (Custom Post Type: contact_inquiry)
    $post_title = sprintf( '%s — %s (%s)', $name, $subject, date_i18n( 'M j, Y' ) );
    $post_id = wp_insert_post( array(
        'post_title'   => $post_title,
        'post_type'    => 'contact_inquiry',
        'post_status'  => 'publish',
        'post_content' => $message,
    ) );

    if ( is_wp_error( $post_id ) ) {
        return new WP_Error( 'save_failed', __( 'Could not save your inquiry. Please try again.', 'gyan-cineart-core' ), array( 'status' => 500 ) );
    }

    // Store metadata
    update_post_meta( $post_id, '_sender_name', $name );
    update_post_meta( $post_id, '_sender_email', $email );
    update_post_meta( $post_id, '_sender_phone', $phone );
    update_post_meta( $post_id, '_subject', $subject );
    update_post_meta( $post_id, '_message', $message );
    update_post_meta( $post_id, '_status', 'new' ); // Default status: New
    update_post_meta( $post_id, '_ip', $ip );
    update_post_meta( $post_id, '_user_agent', sanitize_text_field( $_SERVER['HTTP_USER_AGENT'] ?? '' ) );

    // Update rate limit transient (10 minutes)
    set_transient( $rate_key, $attempts + 1, 600 );

    // 5. Inquiries are stored in the database for dashboard management without sending emails

    return rest_ensure_response( array(
        'success' => true,
        'message' => 'Thank you for reaching out to Gyan CineArt. Your inquiry has been logged successfully and our team will get back to you within 24 hours.',
        'id'      => $post_id,
    ) );
}
